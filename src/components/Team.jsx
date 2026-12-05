import SectionHeading from './ui/SectionHeading';
import Reveal from './Reveal';

const TEAM = [
  {
    initials: 'KC',
    name: '陳嘉豪 Ka Ho Chan',
    role: '創辦人及 AI 導師',
    bio: '前全棧工程師，相信每個團隊都可以自己動手做。主理 AI Lesson 課堂設計同實作環節。',
  },
  {
    initials: 'WL',
    name: '梁慧敏 Wai Man Leung',
    role: '課程總監',
    bio: '十年企業培訓經驗，將複雜的 AI 概念拆成一步一步做得到的練習，照顧零基礎學員。',
  },
  {
    initials: 'TY',
    name: '何芷欣 Tsz Yan Ho',
    role: '中小企成功顧問',
    bio: '負責課後跟進，幫學員將課堂成果接上實際業務，確保網頁真係用得上。',
  },
];

export default function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="scroll-mt-24 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="team-title"
          eyebrow="Team"
          title="教你嘅人"
          lead="導師全部來自工程及培訓前線，明白中小企時間緊，所以課堂全部以「做到為止」設計。"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 90}>
              <article className="group h-full rounded-[1.75rem] border border-ink/10 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span
                  aria-hidden="true"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-ink font-display text-2xl text-amber transition-transform duration-300 group-hover:-rotate-3"
                >
                  {member.initials}
                </span>
                <h3 className="mt-6 font-display text-2xl font-normal text-ink">{member.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/55">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">{member.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
