export default function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  tone = 'light',
  align = 'center',
  className = '',
  children,
}) {
  const isDark = tone === 'dark';
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <div className={`mb-12 flex flex-col gap-5 sm:mb-16 ${alignment} ${className}`}>
      <p
        className={`flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] ${
          isDark ? 'text-amber' : 'text-ink/70'
        }`}
      >
        <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
        {eyebrow}
      </p>

      <h2
        id={id}
        className={`max-w-3xl font-display text-4xl font-normal leading-[1.12] sm:text-5xl lg:text-6xl ${
          isDark ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-cream/70' : 'text-ink/70'
          }`}
        >
          {lead}
        </p>
      )}

      {children}
    </div>
  );
}
