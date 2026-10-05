// src/sections/About.jsx

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import services from '../data/services';
import SkillMap from '../components/Skillmap';
import skills from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

const engineeringPrinciples = [
  {
    number: '01',
    title: 'Systems first',
    description:
      'I think beyond individual models and features, connecting data, APIs, interfaces, infrastructure, and deployment into complete systems.',
  },
  {
    number: '02',
    title: 'Practical AI',
    description:
      'The goal is not simply to use AI, but to turn machine learning and LLM capabilities into reliable and useful software.',
  },
  {
    number: '03',
    title: 'Production minded',
    description:
      'I consider evaluation, APIs, performance, deployment, maintainability, and user experience as part of the engineering problem.',
  },
];

const focusAreas = [
  'Machine Learning',
  'LLM Applications',
  'RAG Systems',
  'Backend APIs',
  'Full-Stack Development',
  'AI Engineering',
];

function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      gsap.fromTo(
        '.about-orbit',
        {
          y: 30,
        },
        {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.to('.about-accent-line', {
        scaleY: 1,
        transformOrigin: 'top',
        ease: 'none',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 75%',
          end: 'bottom 80%',
          scrub: true,
        },
      });
    },
    {
      scope: aboutRef,
    }
  );

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] px-4 py-24 sm:px-8 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* =========================================================
            ABOUT / ENGINEERING PROFILE
        ========================================================= */}
        <div className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            {/* Left column */}
            <div className="relative">
              <Reveal>
                <SectionLabel>About / Engineering</SectionLabel>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-6 max-w-lg text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]">
                  Building the layer between
                  <span className="text-white/35"> intelligence </span>
                  and
                  <span className="text-[#00d9ff]"> real software.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-7 max-w-md text-sm leading-7 text-white/45 sm:text-base sm:leading-8">
                  My work sits at the intersection of AI engineering,
                  machine learning, backend systems, and modern web
                  development.
                </p>
              </Reveal>

              {/* Focus areas */}
              <Reveal delay={0.3}>
                <div className="mt-9">
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
                    Current focus
                  </p>

                  <div className="mt-4 flex max-w-md flex-wrap gap-2">
                    {focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white/45 transition-colors duration-300 hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.05] hover:text-[#00d9ff]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right column */}
            <div className="about-content relative">
              <Reveal delay={0.15}>
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.018] p-6 sm:p-8 lg:p-10">
                  {/* Decorative system line */}
                  <div className="absolute right-0 top-0 h-24 w-24 border-r border-t border-[#00d9ff]/20" />

                  <div className="relative">
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#00d9ff]/65">
                      Engineering approach
                    </p>

                    <p className="mt-6 max-w-3xl text-xl leading-8 tracking-[-0.02em] text-white/80 sm:text-2xl sm:leading-9 lg:text-[1.7rem] lg:leading-10">
                      I build systems where models are only one part of the
                      solution. The real value comes from connecting
                      intelligence with reliable data, APIs, interfaces,
                      evaluation, and deployment.
                    </p>

                    <div className="mt-8 grid gap-4 border-t border-white/[0.07] pt-6 sm:grid-cols-3">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">
                          Layer 01
                        </p>

                        <p className="mt-2 text-sm font-medium text-white/70">
                          Intelligence
                        </p>

                        <p className="mt-1 text-xs leading-5 text-white/35">
                          ML, LLMs, NLP and multimodal systems.
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">
                          Layer 02
                        </p>

                        <p className="mt-2 text-sm font-medium text-white/70">
                          Infrastructure
                        </p>

                        <p className="mt-1 text-xs leading-5 text-white/35">
                          APIs, databases, containers and deployment.
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">
                          Layer 03
                        </p>

                        <p className="mt-2 text-sm font-medium text-white/70">
                          Experience
                        </p>

                        <p className="mt-1 text-xs leading-5 text-white/35">
                          Interfaces people can actually use.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Engineering principles */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {engineeringPrinciples.map((principle, index) => (
                  <Reveal key={principle.number} delay={0.2 + index * 0.08}>
                    <article className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.012] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d9ff]/20 hover:bg-[#00d9ff]/[0.025]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-[#00d9ff]/55">
                          {principle.number}
                        </span>

                        <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff]/40 transition-all duration-300 group-hover:bg-[#00d9ff] group-hover:shadow-[0_0_12px_rgba(0,217,255,0.7)]" />
                      </div>

                      <h3 className="mt-6 text-sm font-semibold text-white/80">
                        {principle.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-white/35">
                        {principle.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            TECHNICAL STACK
            Existing SkillMap is intentionally preserved.
        ========================================================= */}
        <div className="mt-28 sm:mt-36">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SectionLabel>Technical Stack</SectionLabel>

                <h2 className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                  The tools behind
                  <span className="text-white/35"> the systems.</span>
                </h2>
              </div>

              <p className="max-w-sm text-xs leading-6 text-white/30 sm:text-right">
                A connected view of the technologies I use across AI,
                backend, infrastructure, and frontend engineering.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <SkillMap skills={skills} />
          </div>
        </div>

        {/* =========================================================
            SERVICES
        ========================================================= */}
        <div className="mt-32 sm:mt-40">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            {/* Services introduction */}
            <div>
              <Reveal>
                <SectionLabel>What I Build</SectionLabel>
              </Reveal>

              <Reveal delay={0.1}>
                <h2 className="mt-6 max-w-md text-3xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
                  From
                  <span className="text-white/35"> intelligent ideas </span>
                  to
                  <span className="text-[#00d9ff]"> working systems.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
                  I work across the full engineering path, from model and
                  data layers to APIs, interfaces, deployment, and production
                  integration.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10 max-w-xl">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
                      Engineering path
                    </p>

                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00d9ff]/45">
                      End-to-end
                    </span>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-4">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />

                    <div className="relative grid grid-cols-5 gap-1 font-size-[0.825rem] text-white/40 sm:gap-2">
                      {[
                        ['01', 'MODEL'],
                        ['02', 'DATA'],
                        ['03', 'API'],
                        ['04', 'UI'],
                        ['05', 'DEPLOY'],
                      ].map(([number, label], index) => (
                        <div
                          key={label}
                          className="group relative flex min-w-0 flex-col items-center"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#050505] font-mono text-[8px] text-white/35 transition-all duration-300 group-hover:border-[#00d9ff]/40 group-hover:text-[#00d9ff]">
                            {number}
                          </div>

                          <span className="mt-3 font-mono text-[8px] uppercase tracking-[0.12em] text-white/40 transition-colors duration-300 group-hover:text-white/70">
                            {label}
                          </span>

                          {index < 4 && (
                            <span className="absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-[18px] h-px bg-white/[0.08]" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Service composition */}
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <Reveal
                  key={service.number}
                  delay={0.08 + index * 0.08}
                >
                  <article
                    className={`group relative h-full min-h-[220px] overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.015] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-7 ${
                      index === 0
                        ? 'sm:translate-y-8'
                        : index === 3
                          ? 'sm:-translate-y-8'
                          : ''
                    }`}
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#00d9ff]/0 blur-3xl transition-all duration-500 group-hover:bg-[#00d9ff]/10" />

                    {/* Corner system marker */}
                    <div className="absolute right-5 top-5 h-7 w-7 border-r border-t border-white/[0.08] transition-colors duration-300 group-hover:border-[#00d9ff]/30" />

                    <div className="relative flex h-full flex-col">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-[#00d9ff]/60 transition-colors group-hover:text-[#00d9ff]">
                          {service.number}
                        </span>

                        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/15">
                          SERVICE
                        </span>
                      </div>

                      <div className="mt-12">
                        <h3 className="max-w-xs text-xl font-semibold tracking-[-0.025em] text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-4 max-w-sm text-xs leading-6 text-white/40 sm:text-sm sm:leading-7">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-auto pt-8">
                        <div className="flex items-center gap-2">
                          <span className="h-px w-8 bg-[#00d9ff]/30 transition-all duration-300 group-hover:w-14 group-hover:bg-[#00d9ff]" />

                          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/20 transition-colors group-hover:text-[#00d9ff]/60">
                            Explore capability
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION ACCENT
      ========================================================= */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-px -translate-x-1/2 overflow-hidden bg-white/[0.05]">
        <div className="about-accent-line h-full w-full scale-y-0 bg-gradient-to-b from-[#00d9ff]/30 to-transparent" />
      </div>
    </section>
  );
}

export default About;