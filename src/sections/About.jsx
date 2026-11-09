// src/sections/About.jsx

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import SkillMap from '../components/SkillMap';
import portfolio from '../data/portfolio.js';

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

const engineeringPath = [
  ['01', 'MODEL'],
  ['02', 'DATA'],
  ['03', 'API'],
  ['04', 'UI'],
  ['05', 'DEPLOY'],
];

function EngineeringPathIcon({ label }) {
  const paths = {
    MODEL: (
      <>
        <path d="M12 3.5a3 3 0 0 0-3 3v1a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3v1a3 3 0 0 0 6 0v-1a3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3v-1a3 3 0 0 0-3-3Z" />
        <path d="M12 6.5v11" />
      </>
    ),
    DATA: (
      <>
        <ellipse cx="12" cy="6" rx="7.5" ry="3" />
        <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
      </>
    ),
    API: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    UI: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </>
    ),
    DEPLOY: (
      <>
        <path d="M12 16V4m0 0L8 8m4-4 4 4" />
        <path d="M5 14v5h14v-5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 text-white/35"
    >
      {paths[label]}
    </svg>
  );
}

function About() {
  const aboutRef = useRef(null);
  const engineeringPathRef = useRef(null);
  const [isEngineeringPathVisible, setIsEngineeringPathVisible] = useState(false);
  const services = portfolio.services ?? [];

  useEffect(() => {
    const path = engineeringPathRef.current;

    if (!path || isEngineeringPathVisible) return undefined;

    if (!('IntersectionObserver' in window)) {
      const frameId = window.requestAnimationFrame(() => {
        setIsEngineeringPathVisible(true);
      });
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsEngineeringPathVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(path);

    return () => observer.disconnect();
  }, [isEngineeringPathVisible]);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (reduceMotion) {
        gsap.set('.about-accent-line', { scaleY: 1 });
        return;
      }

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
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={aboutRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/[0.06] px-4 py-24 sm:px-8 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* ABOUT / ENGINEERING PROFILE */}
        <div className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            {/* Introduction */}
            <div className="relative">
              <Reveal>
                <SectionLabel>About / Engineering</SectionLabel>
              </Reveal>

              <Reveal delay={0.1}>
                <h2
                  id="about-heading"
                  className="mt-6 max-w-lg text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]"
                >
                  Building the layer between
                  <span className="text-white/35"> intelligence </span>
                  and
                  <span className="text-[#00d9ff]">
                    {' '}
                    real software.
                  </span>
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
                  <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.24em] text-white/25">
                    Current focus
                  </p>

                  <div className="mt-4 flex max-w-md flex-wrap gap-2">
                    {(portfolio.focus ?? []).map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.08em] text-white/45 transition-colors duration-300 hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.05] hover:text-[#00d9ff]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Engineering approach */}
            <div className="about-content relative">
              <Reveal delay={0.15}>
                <div className="group/approach relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.018] p-6 transition-colors duration-500 hover:border-[#00d9ff]/15 hover:bg-white/[0.025] sm:p-8 lg:p-10">
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-24 w-24 border-r border-t border-[#00d9ff]/20 transition-all duration-500 group-hover/approach:h-28 group-hover/approach:w-28"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#00d9ff]/[0.035] opacity-0 blur-3xl transition-opacity duration-500 group-hover/approach:opacity-100"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.24em] text-[#00d9ff]/65">
                        Engineering approach
                      </p>

                      <span className="hidden font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/15 sm:block">
                        SYSTEMS / 01
                      </span>
                    </div>

                    <p className="mt-6 max-w-3xl text-xl font-semibold leading-8 tracking-[-0.02em] text-white/90 sm:text-2xl sm:leading-9 lg:text-[1.7rem] lg:leading-10">
                      I build systems where models are only one part of the
                      solution. The real value comes from connecting
                      intelligence with reliable data, APIs, interfaces,
                      evaluation, and deployment.
                    </p>

                    <div className="mt-8 grid gap-4 border-t border-white/[0.07] pt-6 sm:grid-cols-3">
                      {[
                        {
                          number: '01',
                          title: 'Intelligence',
                          description: 'ML, LLMs, NLP and multimodal systems.',
                        },
                        {
                          number: '02',
                          title: 'Infrastructure',
                          description: 'APIs, databases, containers and deployment.',
                        },
                        {
                          number: '03',
                          title: 'Experience',
                          description: 'Interfaces people can actually use.',
                        },
                      ].map((layer) => (
                        <div key={layer.number} className="group/layer">
                          <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.2em] text-white/25 transition-colors group-hover/layer:text-[#00d9ff]/60">
                            Layer {layer.number}
                          </p>

                          <p className="mt-2 text-sm font-medium text-white/70 transition-colors group-hover/layer:text-white">
                            {layer.title}
                          </p>

                          <p className="mt-1 text-[length:var(--section-copy-font-size)] leading-6 text-white/35">
                            {layer.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Engineering principles */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {engineeringPrinciples.map((principle, index) => (
                  <Reveal
                    key={principle.number}
                    delay={0.2 + index * 0.08}
                  >
                    <article className="group/principle relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.012] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-6">
                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 top-0 w-px origin-bottom scale-y-0 bg-[#00d9ff] transition-transform duration-500 group-hover/principle:scale-y-100"
                      />

                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[length:var(--section-label-font-size)] tracking-[0.2em] text-[#00d9ff]/45 transition-colors group-hover/principle:text-[#00d9ff]">
                          {principle.number}
                        </span>

                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#00d9ff]/25 transition-colors group-hover/principle:bg-[#00d9ff]"
                        />
                      </div>

                      <div className="mt-5 h-px w-7 bg-white/[0.08] transition-all duration-500 group-hover/principle:w-12 group-hover/principle:bg-[#00d9ff]/30" />

                      <h3 className="mt-5 text-sm font-semibold tracking-normal text-white/80 transition-colors group-hover/principle:text-[#00d9ff]">
                        {principle.title}
                      </h3>

                      <p className="mt-2 text-[length:var(--section-copy-font-size)] leading-6 text-white/35 transition-colors group-hover/principle:text-white/50">
                        {principle.description}
                      </p>

                      <div className="mt-7 flex items-center justify-between">
                        <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/15">
                          Engineering principle
                        </span>

                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-white/15 transition-colors group-hover/principle:text-[#00d9ff]"
                        >
                          →
                        </span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TECHNICAL STACK */}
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

              <p className="max-w-sm text-[length:var(--section-copy-font-size)] leading-6 text-white/30 sm:text-right">
                A connected view of the technologies I use across AI,
                backend, infrastructure, and frontend engineering.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <SkillMap />
          </div>
        </div>

        {/* SERVICES */}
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
                  <span className="text-white/35">
                    {' '}
                    intelligent ideas{' '}
                  </span>
                  to
                  <span className="text-[#00d9ff]">
                    {' '}
                    working systems.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
                  I work across the full engineering path, from model and
                  data layers to APIs, interfaces, deployment, and production
                  integration.
                </p>
              </Reveal>

              {/* Engineering path */}
              <Reveal delay={0.3}>
                <div className="mt-10 max-w-xl">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.24em] text-white/25">
                      Engineering path
                    </p>

                    <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.2em] text-[#00d9ff]/45">
                      End-to-end
                    </span>
                  </div>

                  <div className="group/path relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-4 transition-colors duration-500 hover:border-[#00d9ff]/20 hover:bg-white/[0.02]">
                    <div
                      ref={engineeringPathRef}
                      className={`engineering-path-rail relative grid grid-cols-5 gap-1 px-1 text-white/40 sm:gap-2 ${
                        isEngineeringPathVisible
                          ? 'engineering-path-active'
                          : ''
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="engineering-path-progress pointer-events-none absolute left-[10%] right-[10%] top-[18px] z-[1] h-px origin-left bg-gradient-to-r from-[#00d9ff]/70 via-[#00d9ff]/45 to-[#00d9ff]/20"
                      />
                      {engineeringPath.map(([number, label], index) => (
                        <div
                          key={label}
                          className="group/path-node relative flex min-w-0 flex-col items-center"
                          style={{ '--path-index': index }}
                        >
                          {index < engineeringPath.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-[18px] h-px bg-white/[0.08]"
                            />
                          )}

                          <div
                            className="engineering-path-node relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#050505] font-mono text-[length:var(--section-label-font-size)] text-white/35 group-hover/path-node:border-[#00d9ff]/40 group-hover/path-node:text-[#00d9ff]"
                          >
                            {number}
                          </div>

                          <span className="mt-3 inline-flex min-w-0 items-center justify-center gap-1 whitespace-nowrap text-center font-mono text-[9px] uppercase tracking-[0.06em] text-white/40 transition-colors group-hover/path-node:text-white/70 sm:text-[length:var(--section-label-font-size)] sm:tracking-[0.12em]">
                            {label}
                            <EngineeringPathIcon label={label} />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Service cards from portfolio.js */}
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <Reveal
                  key={service.id}
                  delay={0.08 + index * 0.08}
                >
                  <article
                    className={`group/service relative h-full min-h-[220px] overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.015] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-7 ${
                      index === 0
                        ? 'sm:translate-y-8'
                        : index === 3
                          ? 'sm:-translate-y-8'
                          : ''
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 top-0 w-px origin-bottom scale-y-0 bg-[#00d9ff] transition-transform duration-500 group-hover/service:scale-y-100"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#00d9ff]/[0.04] opacity-0 blur-3xl transition-opacity duration-500 group-hover/service:opacity-100"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute right-5 top-5 h-7 w-7 border-r border-t border-white/[0.08] transition-all duration-300 group-hover/service:h-9 group-hover/service:w-9 group-hover/service:border-[#00d9ff]/30"
                    />

                    <div className="relative flex h-full flex-col">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[length:var(--section-label-font-size)] tracking-[0.2em] text-[#00d9ff]/60">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.16em] text-white/15">
                          SERVICE
                        </span>
                      </div>

                      <div className="mt-12">
                        <h3 className="max-w-xs text-xl font-semibold tracking-[-0.025em] text-white transition-colors duration-300 group-hover/service:text-[#00d9ff] sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-4 max-w-sm text-[length:var(--section-copy-font-size)] leading-6 text-white/40 transition-colors duration-300 group-hover/service:text-white/50 sm:leading-7">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-px w-8 bg-[#00d9ff]/30 transition-all duration-300 group-hover/service:w-14 group-hover/service:bg-[#00d9ff]"
                          />

                          <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/20 transition-colors duration-300 group-hover/service:text-[#00d9ff]/60">
                            Engineering capability
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-[11px] text-white/20 transition-colors duration-300 group-hover/service:border-[#00d9ff]/30 group-hover/service:text-[#00d9ff]"
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-px -translate-x-1/2 overflow-hidden bg-white/[0.05]"
      >
        <div className="about-accent-line h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[#00d9ff]/30 to-transparent" />
      </div>
    </section>
  );
}

export default About;