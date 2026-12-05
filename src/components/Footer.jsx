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
    <footer className="relative overflow-hidden bg-primary text-mist">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Closing CTA */}
        <div className="flex flex-col items-center gap-7 border-b border-white/10 py-16 text-center sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Let&apos;s code together
          </p>
          <h2 className="max-w-2xl font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Learn AI in an easier way.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-mist/70">
            留低資料，1 個工作天內我哋就會聯絡你，安排 15 分鐘免費查詢。
          </p>
          <Button href="#contact" variant="primaryDark" size="lg">
            立即預約查詢
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Button>
        </div>

        {/* Footer body */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-heading text-sm font-extrabold text-primary"
              >
                a
              </span>
              <span className="font-heading text-base font-bold tracking-tight">abc company</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist/60">
              讓中小企更容易學會 AI — 由第一個網頁開始。
            </p>
          </div>

          <nav aria-label="頁尾導覽">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-mist/60">網站導覽</h2>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist/70 transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-mist/60">聯絡</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-mist/70">
              <li>
                <a
                  href="mailto:hello@abccompany.ai"
                  className="transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
                >
                  hello@abccompany.ai
                </a>
              </li>
              <li>
                <a
                  href="tel:+85251234567"
                  className="transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
                >
                  +852 5123 4567
                </a>
              </li>
              <li className="text-mist/60">香港 · 線上及實體授課</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/10 py-7 text-center text-xs text-mist/60 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 abc company. All rights reserved.</p>
          <p>Learn AI in an easier way · Let&apos;s code together</p>
        </div>
      </div>
    </footer>
  );
}
