//src/components/Button.jsx

function Button({
  children,
  href,
  variant = 'primary',
}) {
  const baseClasses =
    'group inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] sm:px-6';

  const variants = {
    primary:
      'bg-[#00d9ff] text-black hover:bg-[#33e2ff] hover:shadow-[0_0_30px_rgba(0,217,255,0.18)]',
    secondary:
      'border border-white/[0.10] bg-white/[0.02] text-white hover:border-white/[0.2] hover:bg-white/[0.05]',
  };

  return (
    <a
      href={href}
      className={`${baseClasses} ${variants[variant]}`}
    >
      <span>{children}</span>

      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

export default Button;