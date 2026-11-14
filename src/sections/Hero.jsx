// src/sections/Hero.jsx

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Button from '../components/Button';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio';

const ThreeDemo = lazy(() => import('../three/Threedemo'));

gsap.registerPlugin(ScrollTrigger);

const resumeUrl = portfolio.resume?.url;
const showResumeButton = Boolean(resumeUrl && resumeUrl !== '#');

function Hero({ onModelProgress }) {
  const heroRef = useRef(null);
  const downloadTimeoutRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(
    () => () => {
      window.clearTimeout(downloadTimeoutRef.current);
    },
    [],
  );

  const handleResumeDownload = (event) => {
    if (isDownloading) {
      event.preventDefault();
      return;
    }

    setIsDownloading(true);

    downloadTimeoutRef.current = window.setTimeout(() => {
      setIsDownloading(false);
      downloadTimeoutRef.current = null;
    }, 5000);
  };

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(
          '.hero-label, .hero-title, .hero-description, .hero-actions, .hero-panel',
          {
            opacity: 1,
            y: 0,
            scale: 1,
          },
        );
        return;
      }

      // Preserve the existing Hero entrance animation and opacity values.
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      timeline
        .from('.hero-label', {
          opacity: 1,
          y: 20,
          duration: 0.6,
        })
        .from(
          '.hero-title',
          {
            opacity: 1,
            y: 45,
            duration: 0.9,
          },
          '-=0.3',
        )
        .from(
          '.hero-description',
          {
            opacity: 1,
            y: 25,
            duration: 0.7,
          },
          '-=0.45',
        )
        .from(
          '.hero-actions',
          {
            opacity: 1,
            y: 20,
            duration: 0.6,
          },
          '-=0.35',
        )
        .from(
          '.hero-panel',
          {
            opacity: 1,
            y: 35,
            scale: 0.97,
            duration: 0.9,
          },
          '-=0.45',
        );

      // Background grid movement while scrolling.
      gsap.to('.hero-grid', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-glow', {
        y: 120,
        scale: 1.25,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Preserve the existing text fade on scroll.
      gsap.fromTo(
        '.hero-title, .hero-description, .hero-actions',
        {
          y: 0,
          opacity: 1,
        },
        {
          y: -40,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '70% top',
            scrub: true,
          },
        },
      );
    },
    {
      scope: heroRef,
    },
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-viewport relative flex min-h-screen items-center overflow-hidden px-4 pt-20 sm:px-8 sm:pt-20 lg:px-10 lg:pt-20"
    >
      {/* Subtle background grid. */}
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Background accent glow. */}
      <div className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.04] blur-[120px]" />

      {/*
        Shared full-width layout:
        - Desktop: text stays on the left; the model uses the right side.
        - Mobile: content and model stack vertically.
        The model is not restricted to a narrow grid column.
      */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center gap-0 py-6 sm:py-8 lg:min-h-[680px] lg:py-10">

        {/* Left-side text and buttons. */}
        <div className="relative z-10 w-full min-w-0 lg:w-[57%] lg:pr-4">
          <div className="hero-label">
            <SectionLabel>{portfolio.profile.role}</SectionLabel>
          </div>

          <h1 className="hero-title max-w-4xl text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white min-[375px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[5.5rem]">
            I build
            <span className="block text-white/35">
              intelligent systems
            </span>
            <span className="block text-[#00d9ff]">
              for the real world.
            </span>
          </h1>

          <p className="hero-description mt-6 max-w-xl text-sm leading-7 text-white/50 sm:mt-8 sm:text-lg">
            {portfolio.profile.shortBio}
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <Button href="#projects">Explore Projects</Button>

            <Button href="#contact" variant="secondary">
              Let's Connect
            </Button>

            {/* Optional resume download button. */}
            {showResumeButton && (
              <a
                href={resumeUrl}
                download
                onClick={handleResumeDownload}
                aria-busy={isDownloading}
                className="relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full border border-[#00d9ff]/30 bg-[#00d9ff]/[0.06] px-5 py-3 text-sm font-medium text-[#00d9ff] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d9ff]/60 hover:bg-[#00d9ff]/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 17v3h14v-3" />
                </svg>

                <span aria-live="polite">
                  {isDownloading
                    ? 'Downloading...'
                    : portfolio.resume.label || 'Download Resume'}
                </span>

                {isDownloading && (
                  <span
                    aria-hidden="true"
                    className="download-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#00d9ff]"
                  />
                )}
              </a>
            )}
          </div>
        </div>

        {/*
          Interactive 3D model:
          - Desktop: positioned independently on the right.
          - Mobile/tablet: follows the text in normal document flow.
          Adjust lg:right-[-4%] to move the model horizontally.
          Adjust lg:top-[4%] to change its vertical position.
        */}
        <div
          className="
            hero-panel relative z-0 mx-auto mt-8
            h-[280px] w-full min-w-0 max-w-xl
            sm:mt-10 sm:h-[340px]
            md:mt-12 md:h-[400px]
            lg:absolute lg:right-[-4%] lg:top-[8%]
            lg:mt-0 lg:h-[98%] lg:w-[65%] lg:max-w-none
          "
        >
          {/* Soft cyan glow; no visible box or border. */}
          <div className="pointer-events-none absolute inset-[10%] rounded-full bg-[#00d9ff]/[0.045] blur-3xl" />

          <Suspense
            fallback={
              <div
                className="flex h-full w-full items-center justify-center"
                role="status"
                aria-label="Loading 3D desktop computer"
              >
                <span className="sr-only">Loading 3D desktop computer...</span>
                <div
                  aria-hidden="true"
                  className="flex w-[min(82%,420px)] flex-col items-center"
                >
                  <div className="w-full rounded-[22px] border border-white/10 bg-white/[0.025] p-3 sm:p-4">
                    <div className="skeleton-shimmer aspect-[1.5] rounded-[14px] border border-[#00d9ff]/15 p-4">
                      <div className="skeleton-shimmer h-2 w-1/3 rounded-full" />
                      <div className="mt-5 grid grid-cols-3 gap-3">
                        <div className="skeleton-shimmer aspect-square rounded-lg" />
                        <div className="skeleton-shimmer aspect-square rounded-lg" />
                        <div className="skeleton-shimmer aspect-square rounded-lg" />
                      </div>
                      <div className="skeleton-shimmer mt-4 h-2 w-2/3 rounded-full" />
                      <div className="skeleton-shimmer mt-2 h-2 w-1/2 rounded-full" />
                    </div>
                  </div>
                  <div className="skeleton-shimmer h-12 w-14 border-x border-white/10" />
                  <div className="skeleton-shimmer h-2 w-1/3 rounded-full" />
                </div>
              </div>
            }
          >
            <ThreeDemo onModelProgress={onModelProgress} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export default Hero;