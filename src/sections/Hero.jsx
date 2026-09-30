//src/sections/Hero.jsx

import { lazy, Suspense, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Button from '../components/Button';
import SectionLabel from '../components/SectionLabel';

const ThreeDemo = lazy(() => import('../three/Threedemo'));

gsap.registerPlugin(ScrollTrigger);

const capabilityItems = [
  {
    label: 'AI / ML',
    detail: 'Models & evaluation',
    position: 'left-[4%] top-[18%]',
  },
  {
    label: 'RAG',
    detail: 'Knowledge systems',
    position: 'right-[4%] top-[26%]',
  },
  {
    label: 'LLM',
    detail: 'Application layer',
    position: 'right-[1%] bottom-[25%]',
  },
  {
    label: 'API',
    detail: 'Production backend',
    position: 'left-[2%] bottom-[18%]',
  },
];

function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(
          '.hero-label, .hero-title, .hero-description, .hero-actions, .hero-visual',
          {
            opacity: 1,
            y: 0,
            scale: 1,
          }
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
          opacity: 0,
          y: 18,
          duration: 0.55,
        })
        .from(
          '.hero-title',
          {
            opacity: 0,
            y: 42,
            duration: 0.85,
          },
          '-=0.25'
        )
        .from(
          '.hero-description',
          {
            opacity: 0,
            y: 22,
            duration: 0.65,
          },
          '-=0.4'
        )
        .from(
          '.hero-actions',
          {
            opacity: 0,
            y: 18,
            duration: 0.55,
          },
          '-=0.35'
        )
        .from(
          '.hero-visual',
          {
            opacity: 0,
            y: 30,
            scale: 0.96,
            duration: 0.85,
          },
          '-=0.5'
        );

      gsap.to('.hero-grid', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-orb', {
        y: 100,
        scale: 1.2,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-copy', {
        y: -45,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '65% top',
          scrub: true,
        },
      });
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-24 sm:px-8 lg:px-10"
    >
      {/* Background spatial field */}
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(0,217,255,0.08),transparent_28%),radial-gradient(circle_at_20%_70%,rgba(0,217,255,0.035),transparent_30%)]" />

      <div className="hero-orb pointer-events-none absolute left-[68%] top-[48%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.035] blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 py-16 sm:gap-20 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
        {/* Hero copy */}
        <div className="hero-copy relative z-10">
          <div className="hero-label">
            <SectionLabel>AI Engineer / Full-Stack Developer</SectionLabel>
          </div>

          <h1 className="hero-title mt-6 max-w-5xl text-[2.9rem] font-semibold leading-[0.94] tracking-[-0.055em] text-white min-[375px]:text-5xl sm:mt-8 sm:text-6xl md:text-7xl lg:text-[5.7rem]">
            Engineering
            <span className="block text-white/35">intelligent</span>
            <span className="block text-[#00d9ff]">systems.</span>
          </h1>

          <p className="hero-description mt-7 max-w-xl text-sm leading-7 text-white/50 sm:mt-8 sm:text-base sm:leading-8">
            I build AI applications and production-ready software across
            machine learning, LLMs, RAG, APIs, and modern web technologies.
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Button href="#projects">Explore Projects</Button>

            <Button href="#contact" variant="secondary">
              Let's Connect
            </Button>
          </div>

          {/* Real capability markers */}
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/25">
              Focus
            </span>

            <span className="text-xs text-white/55">AI Systems</span>
            <span className="h-1 w-1 rounded-full bg-[#00d9ff]/60" />
            <span className="text-xs text-white/55">RAG / LLM</span>
            <span className="h-1 w-1 rounded-full bg-[#00d9ff]/60" />
            <span className="text-xs text-white/55">ML Engineering</span>
          </div>
        </div>

        {/* 3D system visual */}
        <div className="hero-visual relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="relative aspect-square">
            {/* Capability labels */}
            {capabilityItems.map((item) => (
              <div
                key={item.label}
                className={`absolute z-20 hidden -translate-y-1/2 sm:block ${item.position}`}
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff] shadow-[0_0_12px_rgba(0,217,255,0.8)]" />

                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
                      {item.label}
                    </p>

                    <p className="mt-0.5 text-[9px] text-white/25">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Main 3D frame */}
            <div className="absolute inset-[8%] overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#080808]/70 shadow-[0_0_80px_rgba(0,217,255,0.035)] backdrop-blur-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.07),transparent_50%)]" />

              <Suspense
                fallback={
                  <div
                    className="flex h-full w-full items-center justify-center"
                    aria-label="Loading 3D system visualization"
                  >
                    <div className="h-9 w-9 animate-spin rounded-full border border-white/10 border-t-[#00d9ff]" />
                  </div>
                }
              >
                <ThreeDemo />
              </Suspense>

              {/* Minimal spatial guides */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00d9ff]/10" />

                <div className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00d9ff]/10" />

                <div className="absolute left-5 top-5 font-mono text-[8px] uppercase tracking-[0.25em] text-white/20">
                  SYSTEM / 01
                </div>

                <div className="absolute bottom-5 right-5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/20">
                  AI ENGINEERING
                </div>
              </div>
            </div>

            {/* Outer frame accents */}
            <div className="absolute right-[2%] top-[10%] h-12 w-12 border-r border-t border-[#00d9ff]/20" />
            <div className="absolute bottom-[10%] left-[2%] h-12 w-12 border-b border-l border-[#00d9ff]/20" />
          </div>
        </div>
      </div>

      {/* Bottom spatial marker */}
      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 sm:flex">
        <span className="h-px w-10 bg-white/10" />
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/20">
          Scroll to explore
        </span>
        <span className="h-px w-10 bg-white/10" />
      </div>
    </section>
  );
}

export default Hero;