import { useState } from 'react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './Reveal';

const FAQS = [
  {
    q: '完全冇程式基礎，跟得上嗎？',
    a: '絕對可以。AI Lesson 就係為零基礎的中小企而設，全部以日常語言操作 OpenCode，導師會逐步解釋每一個動作，學員唔需要事先識 HTML 或任何程式語言。',
  },
  {
    q: '上課形式係點？需要準備咩？',
    a: '小班制，每班 6–8 人，可選擇線上或到訪貴辦公室。學員只需要一部手提電腦同瀏覽器，OpenCode 環境我哋會協助安裝。',
  },
  {
    q: '課程幾耐？進度點安排？',
    a: '共 4 堂，每堂 2.5 小時，可按團隊時間弹性編排（建議一星期一堂）。企業內部培訓可另行安排全日或分段課程。',
  },
  {
    q: '學完之後有支援嗎？',
    a: '有。課程結束後 30 日內提供 WhatsApp 支援，學員遇到問題可以即場問，我哋會確保你真係用得到、更新到。',
  },
  {
    q: '收費係點計算？',
    a: '先預約 15 分鐘免費查詢，了解團隊人數同目標後，我哋會提供書面報價。個人報名同企業團體培訓有不同的收費方式。',
  },
];

function FaqItem({ item, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="rounded-2xl border border-primary/10 bg-white shadow-soft transition-colors duration-300 has-[:focus-visible]:border-primary/40">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-5 rounded-2xl px-5 py-5 text-left transition-colors duration-200 hover:text-primary/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-7"
        >
          <span className="font-heading text-base font-semibold text-primary sm:text-lg">
            {item.q}
          </span>
          <span
            aria-hidden="true"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              open ? 'rotate-45 bg-accent text-primary' : 'bg-primary/5 text-primary'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="px-5 pb-5 sm:px-7"
      >
        <p className="border-t border-primary/10 pt-4 text-sm leading-relaxed text-primary/70 sm:text-base">
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="常見問題"
          lead="仲有其他問題？直接聯絡我哋，1 個工作天內回覆。"
        />

        <Reveal>
          <div className="space-y-4">
            {FAQS.map((item, index) => (
              <FaqItem
                key={item.q}
                item={item}
                index={index}
                open={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
