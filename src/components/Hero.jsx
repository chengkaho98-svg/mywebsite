import Button from './ui/Button';
import Reveal from './Reveal';

const CHART_BARS = [
  { cls: 'h-9 bg-[#DAD5C6]', w: 'w-10' },
  { cls: 'h-14 bg-ink', w: 'w-10' },
  { cls: 'h-11 bg-[#CBC6B6]', w: 'w-10' },
  { cls: 'h-[4.5rem] bg-amber', w: 'w-10' },
  { cls: 'h-12 bg-[#E2DECF]', w: 'w-10' },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#171B20] pb-20 pt-32 text-white sm:pb-28 sm:pt-40"
    >
      {/* Cinematic backdrop — cool base, warm glow, vignette, motion streaks */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#1B2026]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_36%_58%,rgba(224,138,60,0.55),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_78%_18%,rgba(128,148,163,0.4),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-linear-gradient(98deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_2px,transparent_2px,transparent_11px)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_95%_85%_at_50%_45%,transparent_35%,rgba(12,14,17,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#121417] to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80 sm:items-center">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-amber sm:mt-0" fill="currentColor">
                <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
              </svg>
              學習用 OpenCode 寫網頁 — 唔使識程式，由零開始，邊做邊學。
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[2.9rem] font-normal leading-[1.04] sm:text-6xl lg:text-[4.6rem]"
            >
              Learn AI in an
              <br className="hidden sm:block" /> easier way.
              <span className="mt-3 block text-white/95">讓團隊自己寫出第一個網頁。</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              abc company 的 AI Lesson，帶中小企團隊用 OpenCode
              寫出真正出得街的網頁——唔使等 developer、唔使學程式語言。
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="#contact" variant="light" size="lg">
                立即預約查詢
              </Button>
              <Button href="#services" variant="ghostDark" size="lg" chip={false}>
                查看課程內容
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-medium text-white/60">
              <span>免費 15 分鐘查詢 · 1 個工作天內回覆</span>
              <span>小班實作 · 6–8 人</span>
            </p>
          </Reveal>
        </div>

        {/* Floating stat card */}
        <Reveal delay={220} className="lg:justify-self-end">
          <div className="rounded-[1.75rem] bg-white p-5 text-ink shadow-lift sm:w-80 lg:mb-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold">AI Lesson</p>
              <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold text-cream">
                +1,200 學員
              </span>
            </div>
            <div className="mt-5 flex h-24 items-end gap-2" aria-hidden="true">
              {CHART_BARS.map((bar, i) => (
                <span key={i} className={`${bar.cls} ${bar.w} rounded-lg`} />
              ))}
            </div>
            <dl className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
              <div>
                <dt className="text-[11px] font-medium text-ink/55">課後滿意度</dt>
                <dd className="font-display text-2xl leading-tight">98%</dd>
              </div>
              <div className="text-right">
                <dt className="text-[11px] font-medium text-ink/55">平均評分</dt>
                <dd className="font-display text-2xl leading-tight">4.9</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
