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

// OPTIONAL FEATURE: Set portfolio.resume.url to a valid path or URL
// to show the resume button. Use an empty string or '#' to hide it.
const resumeUrl = portfolio.resume?.url;
const showResumeButton = Boolean(resumeUrl && resumeUrl !== '#');

function Hero() {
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
      className="hero-viewport relative flex min-h-screen items-center overflow-hidden px-4 pt-24 sm:px-8 lg:px-10"
    >
      {/* Background grid */}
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

      {/* Accent glow */}
      <div className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.04] blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 py-16 sm:gap-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        {/* Main content */}
        <div>
          <div className="hero-label">
            <SectionLabel>{portfolio.profile.role}</SectionLabel>
          </div>

          <h1 className="hero-title max-w-4xl text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white min-[375px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]">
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

            {/* OPTIONAL FEATURE: Remove this block to remove the resume action. */}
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

        {/* System panel */}
        <div className="hero-panel relative mx-auto w-full max-w-sm sm:max-w-md lg:ml-auto">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-4 backdrop-blur-sm sm:p-6">
            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35">
                  System Interface
                </p>

                <p className="mt-1 text-sm text-white/75">
                  AI_CORE_01
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00d9ff] shadow-[0_0_12px_#00d9ff]" />
                <span className="text-[10px] uppercase tracking-widest text-[#00d9ff]">
                  Online
                </span>
              </div>
            </div>

            {/* 3D visualization */}
            <div className="relative my-5 aspect-square overflow-hidden rounded-2xl border border-white/[0.06] bg-[#070707] sm:my-6">
              <Suspense
                fallback={
                  <div
                    className="flex aspect-square w-full items-center justify-center"
                    aria-label="Loading 3D system visualization"
                  >
                    <div className="h-8 w-8 animate-spin rounded-full border border-white/10 border-t-[#00d9ff]" />
                  </div>
                }
              >
                <ThreeDemo />
              </Suspense>

              <div className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00d9ff]/20" />
                <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00d9ff]/25" />
                <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00d9ff]/35" />

                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00d9ff]/10 ring-1 ring-[#00d9ff]/40">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00d9ff] shadow-[0_0_20px_#00d9ff]" />
                </div>

                {/* Data points */}
                <span className="absolute left-[24%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]" />
                <span className="absolute right-[24%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]" />
                <span className="absolute bottom-[25%] left-[32%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]" />
                <span className="absolute bottom-[30%] right-[30%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]" />
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 sm:p-3">
                <p className="text-[9px] uppercase tracking-widest text-white/30">
                  MODELS
                </p>
                <p className="mt-2 text-xs font-semibold text-white sm:text-sm">
                  ML / LLM
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-[9px] uppercase tracking-widest text-white/30">
                  SYSTEMS
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  RAG / API
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-[9px] uppercase tracking-widest text-white/30">
                  STACK
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  Python
                </p>
              </div>
            </div>
          </div>

          {/* Decorative corner */}
          <div className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-full bg-[#00d9ff]/10 blur-2xl" />
        </div>
      </div>
    </section>
  );
}

export default Hero;