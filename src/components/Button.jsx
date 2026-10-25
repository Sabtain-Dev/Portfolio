//src/components/Button.jsx

import scrollToSection from '../utils/scrollToSection';

function Button({
  children,
  href,
  variant = 'primary',
}) {
  const baseClasses =
    'inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold sm:px-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]';

  const variants = {
    primary:
      'bg-[#00d9ff] text-black hover:scale-[1.03] hover:bg-[#33e2ff]',
    secondary:
      'border border-white/10 bg-white/[0.02] text-white hover:border-white/20 hover:bg-white/[0.05]',
  };

  return (
    <a
      href={href}
      onClick={scrollToSection}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </a>
  );
}

export default Button;