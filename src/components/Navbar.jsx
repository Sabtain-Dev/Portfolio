//src/components/Navbar.jsx

import { useEffect, useState } from 'react';
import scrollToSection from '../utils/scrollToSection';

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean);

    let animationFrameId = null;

    const updateNavigation = () => {
      if (animationFrameId !== null) return;

      animationFrameId = window.requestAnimationFrame(() => {
        const viewportAnchor = window.innerHeight * 0.3;
        let currentSection = sections[0]?.id ?? 'home';
        let closestDistance = Infinity;

        for (const section of sections) {
          const distance = Math.abs(
            section.getBoundingClientRect().top - viewportAnchor,
          );

          if (section.getBoundingClientRect().top <= viewportAnchor) {
            currentSection = section.id;
            closestDistance = distance;
          } else if (closestDistance === Infinity && distance < closestDistance) {
            currentSection = section.id;
            closestDistance = distance;
          }
        }

        setActiveSection((previous) =>
          previous === currentSection ? previous : currentSection,
        );

        setIsScrolled(window.scrollY > 12);

        animationFrameId = null;
      });
    };

    updateNavigation();

    window.addEventListener('scroll', updateNavigation, {
      passive: true,
    });
    window.addEventListener('resize', updateNavigation);

    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  // Close the mobile menu with Escape or when desktop width is reached.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  const handleNavigation = (event) => {
    scrollToSection(event);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? 'border-white/10 bg-[#050505]/95 shadow-lg shadow-black/10'
          : 'border-white/[0.06] bg-[#050505]/80'
      } backdrop-blur-xl`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={handleNavigation}
          aria-label="Muhammad Sabtain Khan — Home"
          className="max-w-[220px] truncate rounded-sm text-base font-bold tracking-tight text-white transition-colors duration-200 hover:text-[#00d9ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00d9ff] sm:max-w-none sm:text-lg"
        >
          Muhammad Sabtain Khan
          <span className="text-[#00d9ff]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavigation}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative rounded-sm py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00d9ff] ${
                  isActive
                    ? 'text-white'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px bg-[#00d9ff] transition-[width] duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((previous) => !previous)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-colors duration-200 hover:border-[#00d9ff]/50 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00d9ff] md:hidden"
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span
              className={`block h-px w-4 bg-white transition-transform duration-300 ${
                isOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />

            <span
              className={`block h-px w-4 bg-white transition-opacity duration-200 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <span
              className={`block h-px w-4 bg-white transition-transform duration-300 ${
                isOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`overflow-hidden border-t border-white/[0.06] bg-[#050505] transition-[max-height,opacity] duration-300 motion-reduce:transition-none md:hidden ${
          isOpen
            ? 'max-h-96 opacity-100'
            : 'pointer-events-none max-h-0 border-t-transparent opacity-0'
        }`}
      >
        <div className="px-5 py-5 sm:px-8">
          <div className="flex flex-col">
            {navItems.map((item) => {
              const sectionId = item.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={isOpen ? 0 : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={handleNavigation}
                  className={`rounded-sm border-b border-white/[0.06] py-4 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00d9ff] ${
                    isActive
                      ? 'text-[#00d9ff]'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {item.label}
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