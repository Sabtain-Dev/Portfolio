//src/components/Navbar.jsx

import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
      const sections = navItems
        .map((link) => document.getElementById(link.href.slice(1)))
        .filter(Boolean);

      let animationFrameId = null;

      const updateActiveSection = () => {
        if (animationFrameId !== null) {
          return;
        }

        animationFrameId = window.requestAnimationFrame(() => {
          const viewportAnchor = window.innerHeight * 0.38;
          let closestSectionId = sections[0]?.id ?? 'home';
          let closestDistance = Number.POSITIVE_INFINITY;

          sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            const sectionCenter = rect.top + rect.height / 2;
            const distance = Math.abs(sectionCenter - viewportAnchor);

            if (distance < closestDistance) {
              closestDistance = distance;
              closestSectionId = section.id;
            }
          });

          setActiveSection((previousSection) =>
            previousSection === closestSectionId
              ? previousSection
              : closestSectionId
          );

          animationFrameId = null;
        });
      };

      updateActiveSection();

      window.addEventListener('scroll', updateActiveSection, {
        passive: true,
      });

      window.addEventListener('resize', updateActiveSection);

      return () => {
        window.removeEventListener('scroll', updateActiveSection);
        window.removeEventListener('resize', updateActiveSection);

        if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
        }
      };
    }, []);
  const handleNavigation = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050505]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <a
          href="#home"
          onClick={handleNavigation}
          className="max-w-[220px] truncate text-base font-bold tracking-tight text-white sm:max-w-none sm:text-lg"
        >
          Muhammad Sabtain Khan
          <span className="text-[#00d9ff]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-white/45 hover:text-white'
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#00d9ff] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-white/20 md:hidden"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-px w-4 bg-white transition-transform duration-300 ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />

            <span
              className={`block h-px w-4 bg-white transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />

            <span
              className={`block h-px w-4 bg-white transition-transform duration-300 ${
                isOpen ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-white/[0.06] bg-[#050505] transition-[max-height,opacity] duration-300 md:hidden ${
          isOpen
            ? 'max-h-96 opacity-100'
            : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 py-5 sm:px-8">
          <div className="flex flex-col">
            {navItems.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavigation}
                  className={`border-b border-white/[0.06] py-4 text-sm transition-colors ${
                    isActive
                      ? 'text-[#00d9ff]'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;