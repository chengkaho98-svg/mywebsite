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
          isDark ? 'text-accent' : 'text-primary/70'
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-1.5 w-1.5 rounded-full ${
            isDark ? 'bg-accent' : 'bg-accent ring-1 ring-primary/20'
          }`}
        />
        {eyebrow}
      </p>

      <h2
        id={id}
        className={`max-w-3xl font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? 'text-mist' : 'text-primary'
        }`}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-mist/70' : 'text-primary/70'
          }`}
        >
          {lead}
        </p>
      )}

      {children}
    </div>
  );
}
