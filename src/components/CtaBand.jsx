import Button from './ui/Button';
import Reveal from './Reveal';

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-accent">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-2xl">
              <h2
                id="cta-title"
                className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-primary sm:text-4xl"
              >
                準備好寫第一個網頁了嗎？
              </h2>
              <p className="mt-4 text-base leading-relaxed text-primary/75 sm:text-lg">
                15 分鐘免費查詢，我哋會按你嘅業務同團隊程度，俾一個最啱的 AI Lesson 方案。
              </p>
            </div>
            <Button href="#contact" variant="dark" size="lg" className="shrink-0">
              立即預約查詢
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
