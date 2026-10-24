
import portfolio from '../data/portfolio.js';
import scrollToSection from '../utils/scrollToSection';

function Footer() {
  const profile = portfolio.profile ?? {};
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] px-4 sm:px-8 lg:px-10">
      <div className="mx-auto w-full max-w-7xl py-7 sm:py-8">
        <div className="flex flex-col gap-3 pb-5 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span>{profile.role || 'AI Engineer & Full-Stack Developer'}</span>

          {profile.location && (
            <span className="text-[#00d9ff]/75">{profile.location}</span>
          )}
        </div>
          
        <div className="flex flex-col gap-3 pt-4 text-xs leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>
            © {currentYear} {profile.name || 'Portfolio'}. All rights reserved.
          </p>

          <a
            href="#home"
            onClick={scrollToSection}
            className="inline-flex min-h-10 items-center gap-2 self-start text-white/45 transition-colors hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/70 sm:self-auto"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;