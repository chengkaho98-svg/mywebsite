import Button from './ui/Button';
import Reveal from './Reveal';

const STEPS = [
  { n: '01', title: '講出你想要乜', desc: '用日常語言描述，唔識 code 都得。' },
  { n: '02', title: 'OpenCode 幫你寫', desc: '即時生成網頁草稿，逐句解釋俾你聽。' },
  { n: '03', title: '修改、上線、收單', desc: '自己動手調整，將成果接上業務。' },
];

const FACTS = ['6–8 人小班', '4 堂實作', '30 日課後支援'];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-primary pb-20 pt-32 text-mist sm:pb-28 sm:pt-40"
    >
      {/* Ambient accent glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -left-32 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-mist/80 backdrop-blur-md">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              AI Lesson · 學習用 OpenCode 寫網頁
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-7 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Learn AI in an
              <br className="hidden sm:block" /> easier way.
              <span className="mt-3 block text-accent">讓團隊自己寫出第一個網頁。</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist/75 sm:text-lg">
              abc company 的 AI Lesson，帶中小企由零開始，用 OpenCode
              寫出真正出得街的網頁——唔使等 developer、唔使學程式語言，邊做邊學。
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="#contact" variant="primaryDark" size="lg">
                立即預約查詢
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Button>
              <Button href="#services" variant="ghostDark" size="lg">
                查看課程內容
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-7 flex items-center gap-2 text-sm text-mist/60">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              已有 30+ 中小企團隊參加 · 查詢 1 個工作天內回覆
            </p>
          </Reveal>
        </div>

        {/* Frosted lesson preview */}
        <Reveal delay={200}>
          <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-lift backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">AI Lesson</p>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-mist/75">
                第 1 課 · 實作中
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/15 px-4 py-3 text-sm leading-relaxed text-mist/90">
                「我想為我間咖啡店做一個可以接受網上訂單的首頁。」
              </p>
              <div className="flex items-start gap-3 rounded-2xl rounded-bl-md border border-accent/30 bg-accent/10 px-4 py-3">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <p className="text-sm leading-relaxed text-mist/90">
                  已生成首頁草稿 — 接住落嚟我哋一齊改內容同上線。
                </p>
              </div>
            </div>

            <ol className="mt-6 space-y-4 border-t border-white/10 pt-5">
              {STEPS.map((step) => (
                <li key={step.n} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 font-heading text-[11px] font-bold text-accent"
                  >
                    {step.n}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-mist">{step.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-mist/60">
                      {step.desc}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {FACTS.map((fact) => (
                <span
                  key={fact}
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-mist/75"
                >
                  {fact}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
