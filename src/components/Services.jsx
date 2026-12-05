import Button from './ui/Button';
import SectionHeading from './ui/SectionHeading';
import Reveal from './Reveal';

const CURRICULUM = [
  { n: '01', title: '認識 AI 與提示詞', desc: '點樣同 AI 溝通，令佢準確明白你想要乜。' },
  { n: '02', title: '用 OpenCode 起碼', desc: '由零生成第一個網頁，即時睇到效果。' },
  { n: '03', title: '修改與設計', desc: '改字、換色、排版——每一步都解釋原理。' },
  { n: '04', title: '發佈與維護', desc: '將網頁上線，並自己持續更新內容。' },
];

const OUTCOMES = [
  {
    title: '第一個自己的網頁',
    desc: '課程結束前，你會有一個可以即場發俾客戶睇的網站，唔再靠外判等排期。',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </svg>
    ),
  },
  {
    title: '一套 AI 協作流程',
    desc: '由構思、生成到修改的固定步驟，返工之後成個團隊都用得上。',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    title: '可以自己更新的網站',
    desc: '產品改價、加內容，你哋自己做到——即慳時間亦慳外判費用。',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 4v5h-5" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-24 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          align="left"
          eyebrow="Services"
          title="唔使識寫 code，都寫到網頁。"
          lead="目前提供一條完整路線：AI Lesson。由概念到上線，四堂之內帶你行完成個過程。"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Dark offering card */}
          <Reveal>
            <div className="flex h-full flex-col rounded-[2rem] bg-ink p-7 text-cream shadow-lift sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
                </svg>
              </span>
              <h3 className="mt-7 font-display text-4xl font-normal sm:text-5xl">AI Lesson</h3>
              <p className="mt-2 text-sm font-bold uppercase tracking-widest text-amber">
                學習用 OpenCode 寫網頁
              </p>
              <p className="mt-5 leading-relaxed text-cream/70">
                為對 AI solution 有興趣的中小企而設。唔使任何程式基礎，導師會由提示詞開始，
                帶你一步一步用 OpenCode 生成、修改並發佈一個真正屬於你業務的網頁。
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  '小班制，6–8 人，每人都有實作時間',
                  '由真實業務出發，課堂產出即時可用',
                  '涵蓋提示詞、生成、修改、發佈全流程',
                  '課後 30 日 WhatsApp 支援，跟到你識為止',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-cream/85 sm:text-base">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-amber" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-9">
                <Button href="#contact" variant="amber" size="lg">
                  立即預約查詢
                </Button>
              </div>
            </div>
          </Reveal>

          {/* White curriculum card with numbered pill rows */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-[2rem] border border-ink/10 bg-white p-7 shadow-soft sm:p-10">
              <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-ink/60">
                課程流程
              </h4>
              <ol className="mt-4 flex-1">
                {CURRICULUM.map((item) => (
                  <li key={item.n} className="flex gap-4 border-b border-ink/10 py-5 last:border-0">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-[11px] font-bold text-cream"
                    >
                      {item.n}
                    </span>
                    <span>
                      <span className="block text-base font-semibold text-ink">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink/60">
                        {item.desc}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-full bg-cream-card px-4 py-2.5 text-center text-xs font-medium text-ink/70 sm:text-sm">
                4 堂 × 2.5 小時 · 線上或到訪 · 可安排企業內部培訓
              </p>
            </div>
          </Reveal>
        </div>

        {/* Outcomes grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {OUTCOMES.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="group h-full rounded-[1.75rem] border border-ink/10 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-amber transition-transform duration-300 group-hover:-rotate-3">
                  {item.icon}
                </span>
                <h3 className="mt-6 font-display text-2xl font-normal text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
