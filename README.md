# mywebsite

abc company — AI Lesson landing page. Built with React 18 + Vite + Tailwind CSS, styled in an editorial serif design language (cream / ink / amber, Instrument Serif + Noto Serif TC + Manrope).

## Sections

Navbar (sticky, condenses on scroll) · Hero (cinematic backdrop, floating stat card) · animated Stats · Services (AI Lesson + curriculum) · CTA band · Team · Testimonials · FAQ accordion · Contact form · Footer.

## Development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve dist/ at http://localhost:4173
```

## Quality checks

```bash
node debug-page.mjs   # Playwright sweep: console errors, overflow, anchors,
                       # fonts, FAQ / mobile menu / form / keyboard navigation
```

Requires Chrome installed locally (uses `channel: 'chrome'`). Starts against `http://localhost:5173` by default; pass a base URL as the first argument to target another server.

## Stack

- React 18 · Vite 5 · Tailwind CSS 3 (utility-only styling)
- Fonts via Google Fonts: Instrument Serif, Noto Serif TC, Manrope
- No custom CSS files; a11y-checked (Lighthouse 100 a11y / BP / SEO)
