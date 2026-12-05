import { useEffect, useState } from 'react';
import Button from './ui/Button';

const LINKS = [
  { href: '#services', label: '服務' },
  { href: '#team', label: '團隊' },
  { href: '#testimonials', label: '學員評價' },
  { href: '#faq', label: '常見問題' },
];

function Logo({ light }) {
  return (
    <a href="#top" className="group flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber font-display text-lg text-ink transition-transform duration-300 group-hover:-rotate-6"
      >
        a
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-sans text-base font-bold tracking-tight transition-colors ${light ? 'text-white' : 'text-ink'}`}>
          abc company
        </span>
        <span className={`mt-1 hidden text-[11px] font-medium tracking-wide transition-colors sm:block ${light ? 'text-white/60' : 'text-ink/60'}`}>
          Let&apos;s code together
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const light = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-ink/10 bg-cream/85 shadow-lg shadow-ink/10 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="主導覽"
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? 'py-3' : 'py-4 sm:py-5'
        }`}
      >
        <Logo light={light} />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:text-amber ${
                  light ? 'text-white/75 hover:text-white' : 'text-ink/70 hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="#contact" variant={light ? 'light' : 'dark'} size="md">
            立即預約查詢
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? '關閉選單' : '開啟選單'}
          className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber md:hidden ${
            light ? 'border-white/35 text-white hover:bg-white/10' : 'border-ink/25 text-ink hover:bg-ink/5'
          }`}
        >
          {menuOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-white/10 bg-ink/95 text-cream backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-4 py-3.5 text-base font-medium text-cream/80 transition-colors hover:bg-white/10 hover:text-cream focus:outline-none focus-visible:bg-white/10"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 pb-2">
            <Button
              href="#contact"
              variant="light"
              size="lg"
              className="w-full"
              onClick={closeMenu}
            >
              立即預約查詢
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
