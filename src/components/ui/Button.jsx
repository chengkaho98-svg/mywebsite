const VARIANTS = {
  // Accent button on light backgrounds
  primary:
    'bg-accent text-primary hover:bg-white hover:shadow-lift focus-visible:outline-primary',
  // Accent button on dark (navy) backgrounds
  primaryDark:
    'bg-accent text-primary hover:bg-white hover:shadow-lift focus-visible:outline-mist',
  // Quiet button on dark (navy) backgrounds
  ghostDark:
    'border border-white/30 text-mist hover:border-white/70 hover:bg-white/10 focus-visible:outline-accent',
  // Navy button on the accent band
  dark: 'bg-primary text-mist hover:bg-primary/90 hover:shadow-lift focus-visible:outline-primary',
};

const SIZES = {
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-9 py-4 text-base',
};

export default function Button({
  as: Tag = 'a',
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide',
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

  if (Tag === 'button') {
    const { type = 'button', ...rest } = props;
    return (
      <button type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  }

  return (
    <Tag href={href} className={classes} {...props}>
      {children}
    </Tag>
  );
}
