import { useState } from 'react';
import Button from './ui/Button';
import SectionHeading from './ui/SectionHeading';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  company: '',
  phone: '',
  email: '',
  interest: 'AI Lesson 課程查詢',
  message: '',
  consent: false,
};

const CONTACT_POINTS = [
  {
    label: '電郵',
    value: 'hello@abccompany.ai',
    href: 'mailto:hello@abccompany.ai',
    icon: (
      <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
    ),
  },
  {
    label: '電話 / WhatsApp',
    value: '+852 5123 4567',
    href: 'tel:+85251234567',
    icon: (
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    ),
  },
  {
    label: '回覆時間',
    value: '1 個工作天內',
    href: null,
    icon: (
      <path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
    ),
  },
];

const inputClasses =
  'w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3.5 text-sm text-ink placeholder:text-ink/70 transition-all duration-200 focus:border-ink/40 focus:outline-none focus:ring-2 focus:ring-amber sm:text-base';

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = '請填寫姓名';
    if (!form.phone.trim() && !form.email.trim()) {
      next.phone = '請提供電話或電郵其中一項';
      next.email = '請提供電話或電郵其中一項';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = '電郵格式不正確';
    }
    if (!form.consent) next.consent = '請先同意我們與你聯絡';
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="同我哋傾下"
          lead="留低資料，我哋會喺 1 個工作天內聯絡你，安排 15 分鐘免費查詢。"
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact details — dark panel */}
          <Reveal>
            <div className="h-full rounded-[2rem] bg-ink p-7 text-cream shadow-lift sm:p-9">
              <h3 className="font-display text-3xl font-normal">直接聯絡 abc company</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">
                想先了解課程是否適合你嘅團隊？歡迎直接搵我哋，冇壓力、唔 hard sell。
              </p>

              <ul className="mt-8 space-y-5">
                {CONTACT_POINTS.map((point) => {
                  const content = (
                    <>
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber"
                      >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {point.icon}
                        </svg>
                      </span>
                      <span>
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/55">
                          {point.label}
                        </span>
                        <span className="mt-1 block text-base font-semibold">{point.value}</span>
                      </span>
                    </>
                  );

                  return (
                    <li key={point.label}>
                      {point.href ? (
                        <a
                          href={point.href}
                          className="-m-2 flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-2">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="mt-8 rounded-2xl bg-amber/15 px-4 py-3.5 text-sm leading-relaxed text-cream/85">
                查詢完全免費 — 告訴我哋你嘅業務，我哋會建議最適合的學習路徑。
              </p>
            </div>
          </Reveal>

          {/* Form — white card */}
          <Reveal delay={120}>
            <div className="h-full rounded-[2rem] border border-ink/10 bg-white p-6 shadow-soft sm:p-9">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full min-h-[24rem] flex-col items-center justify-center gap-4 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-amber"
                  >
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <h3 className="font-display text-3xl font-normal text-ink">多謝你嘅查詢！</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-ink/70 sm:text-base">
                    我哋已收到你的資料，會喺 1 個工作天內透過電話或電郵與你聯絡。
                  </p>
                  <Button
                    as="button"
                    variant="outline"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    chip={false}
                  >
                    再提交一份
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-3xl font-normal text-ink">預約免費查詢</h3>
                  <p className="mt-2 text-sm text-ink/60">帶 * 為必填項目</p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                        姓名 *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        value={form.name}
                        onChange={update('name')}
                        placeholder="陳大文"
                        className={`${inputClasses} ${errors.name ? 'border-red-500/70 focus:ring-red-300' : ''}`}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-2 block text-sm font-semibold text-ink">
                        公司名稱
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={update('company')}
                        placeholder="abc company"
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">
                        電話 *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder="+852 9123 4567"
                        className={`${inputClasses} ${errors.phone ? 'border-red-500/70 focus:ring-red-300' : ''}`}
                      />
                      {errors.phone && (
                        <p id="phone-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
                        電郵 *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        value={form.email}
                        onChange={update('email')}
                        placeholder="you@company.com"
                        className={`${inputClasses} ${errors.email ? 'border-red-500/70 focus:ring-red-300' : ''}`}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="interest" className="mb-2 block text-sm font-semibold text-ink">
                        查詢類型
                      </label>
                      <select
                        id="interest"
                        name="interest"
                        value={form.interest}
                        onChange={update('interest')}
                        className={`${inputClasses} cursor-pointer`}
                      >
                        <option>AI Lesson 課程查詢</option>
                        <option>企業內部團隊培訓</option>
                        <option>合作或其他查詢</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">
                        留言
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="簡單介紹一下你嘅業務，或者你想團隊學到咩？"
                        className={`${inputClasses} resize-y`}
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="consent"
                      className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink/70"
                    >
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={update('consent')}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'consent-error' : undefined}
                        className="mt-0.5 h-5 w-5 shrink-0 rounded border-ink/30 accent-[#181611] focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2"
                      />
                      <span>我同意 abc company 使用上述資料與我聯絡及提供課程資訊。</span>
                    </label>
                    {errors.consent && (
                      <p id="consent-error" role="alert" className="mt-2 text-xs font-medium text-red-700">
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div className="mt-7">
                    <Button as="button" type="submit" variant="dark" size="lg" className="w-full">
                      立即預約查詢
                    </Button>
                    <p className="mt-3 text-center text-xs text-ink/70">
                      你嘅資料只會用於回覆本次查詢，絕不分享予第三方。
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
