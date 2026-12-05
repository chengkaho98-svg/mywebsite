const ARROW_UP_RIGHT = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

const VARIANTS = {
  // White pill with ink circle chip — used on dark/photo backgrounds
  light:
    'bg-white text-ink hover:bg-cream hover:shadow-lift focus-visible:outline-ink [&_span.chip]:bg-ink [&_span.chip]:text-cream',
  // Ink pill with amber circle chip — used on cream backgrounds
  dark: 'bg-ink text-cream hover:bg-ink/90 hover:shadow-lift focus-visible:outline-ink [&_span.chip]:bg-amber [&_span.chip]:text-ink',
  // Amber pill — used on dark panels
  amber: 'bg-amber text-ink hover:bg-[#EB9B55] hover:shadow-lift focus-visible:outline-ink [&_span.chip]:bg-ink [&_span.chip]:text-cream',
  // Quiet outline on dark backgrounds
  ghostDark: 'border border-white/40 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white',
  // Quiet outline on cream backgrounds
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink/5 focus-visible:outline-ink',
};

const SIZES = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  as: Tag = 'a',
  href,
  variant = 'dark',
  size = 'md',
  chip = true,
  className = '',
  children,
  ...props
}) {
  const hasChip = chip && ['light', 'dark', 'amber'].includes(variant);
  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide',
    'transition-all duration-200 ease-out will-change-transform',
    'hover:-translate-y-0.5 active:translate-y-0',
    'focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0',
    VARIANTS[variant],
    SIZES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      {children}
      {hasChip && (
        <span aria-hidden="true" className="chip flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200">
          {ARROW_UP_RIGHT}
        </span>
      )}
    </>
  );

  if (Tag === 'button') {
    const { type = 'button', ...rest } = props;
    return (
      <button type={type} className={classes} {...rest}>
        {inner}
      </button>
    );
  }

  return (
    <Tag href={href} className={classes} {...props}>
      {inner}
    </Tag>
  );
}
