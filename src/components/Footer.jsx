import Button from './ui/Button';

const LINKS = [
  { href: '#services', label: '服務' },
  { href: '#team', label: '團隊' },
  { href: '#testimonials', label: '學員評價' },
  { href: '#faq', label: '常見問題' },
  { href: '#contact', label: '聯絡我們' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,138,60,0.2),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Closing CTA */}
        <div className="flex flex-col items-center gap-7 border-b border-white/10 py-16 text-center sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber">
            Let&apos;s code together
          </p>
          <h2 className="max-w-3xl font-display text-5xl font-normal leading-[1.08] sm:text-7xl">
            Learn AI in an easier way.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-cream/70">
            留低資料，1 個工作天內我哋就會聯絡你，安排 15 分鐘免費查詢。
          </p>
          <Button href="#contact" variant="light" size="lg">
            立即預約查詢
          </Button>
        </div>

        {/* Footer body */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber font-display text-lg text-ink"
              >
                a
              </span>
              <span className="font-sans text-base font-bold tracking-tight">abc company</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              讓中小企更容易學會 AI — 由第一個網頁開始。
            </p>
          </div>

          <nav aria-label="頁尾導覽">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/60">網站導覽</h2>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-amber focus:outline-none focus-visible:text-amber"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/60">聯絡</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>
                <a
                  href="mailto:hello@abccompany.ai"
                  className="transition-colors hover:text-amber focus:outline-none focus-visible:text-amber"
                >
                  hello@abccompany.ai
                </a>
              </li>
              <li>
                <a
                  href="tel:+85251234567"
                  className="transition-colors hover:text-amber focus:outline-none focus-visible:text-amber"
                >
                  +852 5123 4567
                </a>
              </li>
              <li className="text-cream/60">香港 · 線上及實體授課</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/10 py-7 text-center text-xs text-cream/60 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 abc company. All rights reserved.</p>
          <p>Learn AI in an easier way · Let&apos;s code together</p>
        </div>
      </div>
    </footer>
  );
}
