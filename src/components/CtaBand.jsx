import Button from './ui/Button';
import Reveal from './Reveal';

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,138,60,0.35),transparent_70%)] blur-2xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <h2
                id="cta-title"
                className="font-display text-4xl font-normal leading-tight text-cream sm:text-5xl"
              >
                準備好寫第一個網頁了嗎？
              </h2>
              <p className="mt-4 text-base leading-relaxed text-cream/70 sm:text-lg">
                15 分鐘免費查詢，我哋會按你嘅業務同團隊程度，俾一個最啱的 AI Lesson 方案。
              </p>
            </div>
            <Button href="#contact" variant="light" size="lg" className="shrink-0">
              立即預約查詢
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
