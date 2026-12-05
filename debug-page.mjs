// Playwright debug sweep for the abc company landing page.
// Usage: node debug-page.mjs [baseUrl]
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:5173/';
const OUT = 'debug-shots';
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1280', width: 1280, height: 800 },
];

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const report = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();

  const consoleMsgs = [];
  const pageErrors = [];
  const badResponses = [];
  const failedRequests = [];

  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') {
      consoleMsgs.push(`${m.type()}: ${m.text()} [${m.location()?.url || 'unknown'}]`);
    }
  });
  page.on('pageerror', (e) => pageErrors.push(String(e)));
  page.on('response', (r) => {
    if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`);
  });
  page.on('requestfailed', (r) => {
    failedRequests.push(`${r.failure()?.errorText || 'failed'} ${r.url()}`);
  });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  // 1) Horizontal overflow (ignore elements clipped by an overflow-x:hidden ancestor)
  const overflow = await page.evaluate(() => {
    const bad = [];
    const isClipped = (el) => {
      let p = el.parentElement;
      while (p && p !== document.body) {
        const cs = getComputedStyle(p);
        if (/(hidden|clip)/.test(`${cs.overflowX}${cs.overflow}`)) return true;
        p = p.parentElement;
      }
      return false;
    };
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.display === 'none') continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > window.innerWidth + 1 && !isClipped(el)) {
        bad.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 70),
          right: Math.round(r.right),
        });
      }
    }
    return { scrollWidth: document.documentElement.scrollWidth, inner: window.innerWidth, bad: bad.slice(0, 10) };
  });

  // 2) Broken internal anchors
  const brokenAnchors = await page.evaluate(() => {
    const ids = new Set([...document.querySelectorAll('[id]')].map((e) => e.id));
    return [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href').slice(1))
      .filter((id) => id && !ids.has(id));
  });

  // 3) Fonts (headings: Instrument Serif + Noto Serif TC; body: Manrope)
  const fonts = await page.evaluate(() => ({
    status: document.fonts.status,
    instrument: document.fonts.check('16px "Instrument Serif"'),
    notoSerifTC: document.fonts.check('16px "Noto Serif TC"', '讓團隊自己寫出第一個網頁'),
    manrope: document.fonts.check('16px Manrope'),
  }));

  // 4) Interactions
  const issues = [];
  const results = {};

  // FAQ accordion
  const faqButtons = page.locator('#faq button[aria-controls]');
  const faqCount = await faqButtons.count();
  if (faqCount > 0) {
    const initiallyOpen = await faqButtons.first().getAttribute('aria-expanded');
    await faqButtons.nth(2).click();
    await page.waitForTimeout(120);
    const thirdOpen = (await faqButtons.nth(2).getAttribute('aria-expanded')) === 'true';
    const firstStillOpen = (await faqButtons.first().getAttribute('aria-expanded')) === 'true';
    const panelVisible = await page.locator('#faq-panel-2').isVisible();
    results.faq = { count: faqCount, initiallyOpen, thirdOpen, firstStillOpen, panelVisible };
    if (!thirdOpen || panelVisible === false) issues.push('FAQ: 第3項未正常打開');
    if (firstStillOpen) issues.push('FAQ: 舊項目冇閂（唔係單開模式）');
  } else {
    issues.push('FAQ: 找唔到 accordion 按鈕');
  }

  // Mobile menu (only when hamburger is visible)
  const hamburger = page.locator('button[aria-controls="mobile-menu"]');
  if (await hamburger.isVisible()) {
    await hamburger.click();
    await page.waitForTimeout(150);
    const menuVisible = await page.locator('#mobile-menu').isVisible();
    const expanded = (await hamburger.getAttribute('aria-expanded')) === 'true';
    const bodyLocked = await page.evaluate(() => document.body.style.overflow === 'hidden');
    await page.locator('#mobile-menu a[href="#faq"]').click();
    await page.waitForTimeout(700);
    const menuClosedAfterNav = !(await page.locator('#mobile-menu').isVisible());
    const faqNearViewport = await page.evaluate(() => {
      const t = document.getElementById('faq').getBoundingClientRect().top;
      return Math.abs(t) < 320;
    });
    results.mobileMenu = { menuVisible, expanded, bodyLocked, menuClosedAfterNav, faqNearViewport };
    if (!menuVisible || !expanded) issues.push('Mobile menu: 開不到/aria-expanded錯');
    if (!menuClosedAfterNav) issues.push('Mobile menu: 撳完 link 冇自動閂');
    if (!bodyLocked) issues.push('Mobile menu: 開選單時 body 冇鎖 scroll');
  }

  // Contact form: empty submit -> errors; valid submit -> success
  const form = page.locator('#contact form');
  if ((await form.count()) > 0) {
    await form.locator('button[type="submit"]').click();
    await page.waitForTimeout(150);
    const errorCount = await page.locator('#contact [role="alert"]').count();
    const nameInvalid = (await page.locator('#name').getAttribute('aria-invalid')) === 'true';
    await page.locator('#name').fill('測試用戶');
    await page.locator('#phone').fill('+852 9000 1234');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#consent').check();
    await form.locator('button[type="submit"]').click();
    await page.waitForTimeout(250);
    const successVisible = (await page.locator('#contact [role="status"]').count()) > 0;
    results.form = { errorCount, nameInvalid, successVisible };
    if (errorCount === 0 || !nameInvalid) issues.push('Form: 空提交冇顯示驗證錯誤');
    if (!successVisible) issues.push('Form: 有效提交後冇顯示成功訊息');
  }

  // 5) Keyboard: fresh load, skip link is the first tab stop and works
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.keyboard.press('Tab');
  const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim() || document.activeElement?.tagName);
  const skipLinkFocused = firstFocus === '跳至主要內容';
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1000);
  const mainFocused = await page.evaluate(() => {
    const main = document.getElementById('main-content');
    return main && (document.activeElement === main || Math.abs(main.getBoundingClientRect().top) < 40);
  });
  results.keyboard = { skipLinkFocused, mainFocused };
  if (!skipLinkFocused) issues.push('Keyboard: 第一個 Tab 唔係 skip link');
  if (!mainFocused) issues.push('Keyboard: Enter 後未跳去主要內容');

  // 6) Screenshot evidence
  await page.screenshot({ path: `${OUT}/${vp.name}.png`, fullPage: true });

  report.push({
    viewport: vp.name,
    scroll: overflow,
    brokenAnchors,
    fonts,
    consoleMsgs: consoleMsgs.slice(0, 10),
    pageErrors,
    badResponses: badResponses.slice(0, 10),
    failedRequests: failedRequests.slice(0, 10),
    interactions: results,
    issues,
  });

  await context.close();
}

await browser.close();
fs.writeFileSync('debug-report.json', JSON.stringify(report, null, 2));

for (const r of report) {
  console.log(`\n=== ${r.viewport} ===`);
  console.log(`overflow: scrollWidth=${r.scroll.scrollWidth} innerWidth=${r.scroll.innerWidth} bad=${JSON.stringify(r.scroll.bad)}`);
  console.log(`brokenAnchors: ${JSON.stringify(r.brokenAnchors)}`);
  console.log(`fonts: ${JSON.stringify(r.fonts)}`);
  console.log(`console: ${JSON.stringify(r.consoleMsgs)}`);
  console.log(`pageErrors: ${JSON.stringify(r.pageErrors)}`);
  console.log(`http>=400: ${JSON.stringify(r.badResponses)}`);
  console.log(`failedRequests: ${JSON.stringify(r.failedRequests)}`);
  console.log(`interactions: ${JSON.stringify(r.interactions)}`);
  console.log(`issues: ${r.issues.length ? JSON.stringify(r.issues) : '(none)'}`);
}
