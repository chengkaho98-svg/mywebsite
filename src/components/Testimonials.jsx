import SectionHeading from './ui/SectionHeading';
import Reveal from './Reveal';

const TESTIMONIALS = [
  {
    quote:
      '上完 AI Lesson，我哋自己改到官網內容同宣傳頁，唔使每次都排隊等 developer。四堂之後真係上到手。',
    name: '黃志明',
    role: '咖啡店創辦人 · 3 間分店',
  },
  {
    quote:
      '導師由零教起，第一堂已經有可以出街的 landing page。團隊而家用 OpenCode 出原型快好多，client meeting 即場改到。',
    name: '李詠恩',
    role: '電商品牌市場經理',
  },
  {
    quote:
      '最欣賞係佢哋唔係淨係教工具，而係教我哋點同 AI 溝通。而家同事有新 idea，自己開個 page 出嚟試先。',
    name: '張偉豪',
    role: '廣告公司合夥人',
  },
];

function Stars() {
  return (
    <div aria-label="評分：5 分（滿分 5 分）" className="flex gap-1" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 text-accent" fill="currentColor">
          <path d="M10 1.6l2.5 5.1 5.6.8-4 4 .9 5.6L10 14.4 5 17.1l1-5.6-4-4 5.6-.8L10 1.6z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative scroll-mt-24 overflow-hidden bg-primary py-20 text-mist sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Testimonials"
          title="學員點講"
          tone="dark"
          lead="來自咖啡店、電商同創意行業的中小企團隊，完成 AI Lesson 之後的真實反饋。"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/10 p-7 shadow-lift backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30">
                <Stars />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-mist/85 sm:text-base">
                  「{item.quote}」
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-heading text-sm font-bold text-accent"
                  >
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-mist">{item.name}</span>
                    <span className="block text-xs text-mist/60">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
