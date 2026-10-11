// src/sections/About.jsx

import { useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import SkillMap from '../components/SkillMap';
import services from '../data/services';
import skills from '../data/skills';
import portfolio from '../data/portfolio';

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

const engineeringPath = [
  ['01', 'MODEL'],
  ['02', 'DATA'],
  ['03', 'API'],
  ['04', 'UI'],
  ['05', 'DEPLOY'],
];

function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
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
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
                    Current focus
                  </p>

                  <div className="mt-4 flex max-w-md flex-wrap gap-2">
                    {focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white/45 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.05] hover:text-[#00d9ff]"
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
                <div className="group/approach relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.018] p-6 transition-all duration-500 hover:border-[#00d9ff]/15 hover:bg-white/[0.025] sm:p-8 lg:p-10">
                  {/* System corner */}
                  <div className="absolute right-0 top-0 h-24 w-24 border-r border-t border-[#00d9ff]/20 transition-all duration-500 group-hover/approach:h-28 group-hover/approach:w-28 group-hover/approach:border-[#00d9ff]/30" />

                  {/* Ambient glow */}
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#00d9ff]/[0.035] opacity-0 blur-3xl transition-opacity duration-500 group-hover/approach:opacity-100" />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#00d9ff]/65">
                        Engineering approach
                      </p>

                      <span className="hidden font-mono text-[8px] uppercase tracking-[0.18em] text-white/15 sm:block">
                        SYSTEMS / 01
                      </span>
                    </div>

                    <p className="mt-6 max-w-3xl text-xl leading-8 tracking-[-0.02em] text-white/80 sm:text-2xl sm:leading-9 lg:text-[1.7rem] lg:leading-10">
                      I build systems where models are only one part of the
                      solution. The real value comes from connecting
                      intelligence with reliable data, APIs, interfaces,
                      evaluation, and deployment.
                    </p>

                    <div className="mt-8 grid gap-4 border-t border-white/[0.07] pt-6 sm:grid-cols-3">
                      {/* Layer 01 */}
                      <div className="group/layer">
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25 transition-colors duration-300 group-hover/layer:text-[#00d9ff]/60">
                          Layer 01
                        </p>
                        <p className="mt-2 text-sm font-medium text-white/70 transition-colors duration-300 group-hover/layer:text-white">
                          Intelligence
                        </p>
                        <p className="mt-1 text-xs leading-5 text-white/35">
                          ML, LLMs, NLP and multimodal systems.
                        </p>
                      </div>

                      {/* Layer 02 */}
                      <div className="group/layer">
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25 transition-colors duration-300 group-hover/layer:text-[#00d9ff]/60">
                          Layer 02
                        </p>
                        <p className="mt-2 text-sm font-medium text-white/70 transition-colors duration-300 group-hover/layer:text-white">
                          Infrastructure
                        </p>
                        <p className="mt-1 text-xs leading-5 text-white/35">
                          APIs, databases, containers and deployment.
                        </p>
                      </div>

                      {/* Layer 03 */}
                      <div className="group/layer">
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25 transition-colors duration-300 group-hover/layer:text-[#00d9ff]/60">
                          Layer 03
                        </p>
                        <p className="mt-2 text-sm font-medium text-white/70 transition-colors duration-300 group-hover/layer:text-white">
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
                  <Reveal
                    key={principle.number}
                    delay={0.2 + index * 0.08}
                  >
                    <article className="group/principle relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.012] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-6">
                      {/* Active edge */}
                      <div className="absolute bottom-0 left-0 top-0 w-px origin-bottom scale-y-0 bg-[#00d9ff] shadow-[0_0_12px_#00d9ff] transition-transform duration-500 group-hover/principle:scale-y-100" />

                      {/* Number and signal */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-[#00d9ff]/45 transition-colors duration-300 group-hover/principle:text-[#00d9ff]">
                          {principle.number}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff]/25 transition-all duration-300 group-hover/principle:bg-[#00d9ff] group-hover/principle:shadow-[0_0_12px_rgba(0,217,255,0.7)]" />
                      </div>

                      {/* Divider */}
                      <div className="mt-5 h-px w-7 bg-white/[0.08] transition-all duration-500 group-hover/principle:w-12 group-hover/principle:bg-[#00d9ff]/30" />

                      <h3 className="mt-5 text-sm font-semibold text-white/80 transition-colors duration-300 group-hover/principle:text-[#00d9ff]">
                        {principle.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-white/35 transition-colors duration-300 group-hover/principle:text-white/50">
                        {principle.description}
                      </p>

                      {/* Interaction marker */}
                      <div className="mt-7 flex items-center justify-between">
                        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/15 transition-colors duration-300 group-hover/principle:text-white/30">
                          Engineering principle
                        </span>
                        <span className="translate-x-0 font-mono text-[11px] text-white/15 transition-all duration-300 group-hover/principle:translate-x-1 group-hover/principle:text-[#00d9ff]">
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

        {/* =========================================================
            OPTIONAL FEATURE: EDUCATION
            Manage entries in portfolio.education in portfolio.js.
            Remove this conditional block to remove Education entirely.
            An empty or missing array hides this block automatically.
        ========================================================= */}
        {portfolio.education?.length > 0 && (
          <div className="mt-24 sm:mt-28">
            <Reveal>
              <SectionLabel>Education</SectionLabel>

              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                Academic <span className="text-white/35">background.</span>
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {portfolio.education.map((item, index) => (
                <Reveal
                  key={item.id || item.institution}
                  delay={index * 0.08}
                >
                  <article className="group/education relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-7">
                    <div className="absolute bottom-0 left-0 top-0 w-px bg-[#00d9ff]/30 transition-colors group-hover/education:bg-[#00d9ff]" />

                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00d9ff]/65">
                      {item.startDate || ''}
                      {item.startDate && item.endDate ? ' — ' : ''}
                      {item.endDate || ''}
                    </p>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-white/90">
                      {item.degree}
                    </h3>

                    {item.field && (
                      <p className="mt-1 text-sm text-white/55">
                        {item.field}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-6 text-white/70">
                      {item.institution}
                    </p>

                    {item.description &&
                      !item.description.startsWith(
                        'Optional short description'
                      ) && (
                        <p className="mt-4 text-xs leading-6 text-white/40">
                          {item.description}
                        </p>
                      )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================
            OPTIONAL FEATURE: CERTIFICATIONS
            Manage entries in portfolio.certifications in portfolio.js.
            Remove this conditional block to remove Certifications.
            An empty or missing array hides this block automatically.
        ========================================================= */}
        {portfolio.certifications?.length > 0 && (
          <div className="mt-20 sm:mt-24">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <SectionLabel>Certifications</SectionLabel>

                  <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                    Verified <span className="text-white/35">learning.</span>
                  </h2>
                </div>

                <p className="max-w-sm text-xs leading-6 text-white/30 sm:text-right">
                  Credentials and structured learning relevant to my
                  engineering work.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {portfolio.certifications.map((item, index) => (
                <Reveal
                  key={item.id || item.title}
                  delay={index * 0.08}
                >
                  <article className="group/certification flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.015] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-white/[0.025] sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full border border-[#00d9ff]/20 bg-[#00d9ff]/[0.05] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#00d9ff]/80">
                        Certificate
                      </span>

                      {item.date && (
                        <span className="text-right text-xs text-white/35">
                          {item.date}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-semibold leading-snug text-white/90 transition-colors group-hover/certification:text-[#00d9ff]">
                      {item.title}
                    </h3>

                    {item.issuer && (
                      <p className="mt-2 text-sm text-white/55">
                        Issued by {item.issuer}
                      </p>
                    )}

                    {item.description && (
                      <p className="mt-4 text-xs leading-6 text-white/40">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-auto pt-6">
                      {item.credentialUrl &&
                        item.credentialUrl !== '#' && (
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-medium text-[#00d9ff]/80 transition-colors hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505]"
                          >
                            Verify credential
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}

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
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
                      Engineering path
                    </p>

                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00d9ff]/45">
                      End-to-end
                    </span>
                  </div>

                  <div className="group/path relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-4 transition-all duration-500 hover:border-[#00d9ff]/20 hover:bg-white/[0.02]">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,217,255,0.035),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover/path:opacity-100" />

                    <div className="relative grid grid-cols-5 gap-1 text-white/40 sm:gap-2">
                      {engineeringPath.map(([number, label], index) => (
                        <div
                          key={label}
                          className="group/path-node relative flex min-w-0 flex-col items-center"
                        >
                          {/* Connecting line */}
                          {index < engineeringPath.length - 1 && (
                            <span className="absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-[18px] h-px bg-white/[0.08] transition-colors duration-500 group-hover/path-node:bg-[#00d9ff]/20" />
                          )}

                          {/* Node */}
                          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#050505] font-mono text-[8px] text-white/35 transition-all duration-300 group-hover/path-node:-translate-y-0.5 group-hover/path-node:border-[#00d9ff]/40 group-hover/path-node:bg-[#071014] group-hover/path-node:text-[#00d9ff] group-hover/path-node:shadow-[0_0_20px_rgba(0,217,255,0.08)]">
                            {number}
                          </div>

                          {/* Label */}
                          <span className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.12em] text-white/40 transition-colors duration-300 group-hover/path-node:text-white/70">
                            {label}
                          </span>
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
                    className={`group/service relative h-full min-h-[220px] overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.015] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-[#00d9ff]/[0.025] sm:p-7 ${
                      index === 0
                        ? 'sm:translate-y-8'
                        : index === 3
                          ? 'sm:-translate-y-8'
                          : ''
                    }`}
                  >
                    {/* Active vertical signal */}
                    <div className="absolute bottom-0 left-0 top-0 w-px origin-bottom scale-y-0 bg-[#00d9ff] shadow-[0_0_14px_#00d9ff] transition-transform duration-500 group-hover/service:scale-y-100" />

                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#00d9ff]/[0.04] opacity-0 blur-3xl transition-opacity duration-500 group-hover/service:opacity-100" />

                    {/* Corner system marker */}
                    <div className="absolute right-5 top-5 h-7 w-7 border-r border-t border-white/[0.08] transition-all duration-300 group-hover/service:h-9 group-hover/service:w-9 group-hover/service:border-[#00d9ff]/30" />

                    <div className="relative flex h-full flex-col">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-[#00d9ff]/60 transition-colors duration-300 group-hover/service:text-[#00d9ff]">
                          {service.number}
                        </span>

                        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/15 transition-colors duration-300 group-hover/service:text-white/30">
                          SERVICE
                        </span>
                      </div>

                      {/* Service content */}
                      <div className="mt-12">
                        <h3 className="max-w-xs text-xl font-semibold tracking-[-0.025em] text-white transition-all duration-300 group-hover/service:translate-x-1 group-hover/service:text-[#00d9ff] sm:text-2xl">
                          {service.title}
                        </h3>

                        <p className="mt-4 max-w-sm text-xs leading-6 text-white/40 transition-colors duration-300 group-hover/service:text-white/50 sm:text-sm sm:leading-7">
                          {service.description}
                        </p>
                      </div>

                      {/* Interaction marker */}
                      <div className="mt-auto pt-8">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <span className="h-px w-8 bg-[#00d9ff]/30 transition-all duration-300 group-hover/service:w-14 group-hover/service:bg-[#00d9ff]" />

                            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/20 transition-colors duration-300 group-hover/service:text-[#00d9ff]/60">
                              Explore capability
                            </span>
                          </div>

                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-[11px] text-white/20 transition-all duration-300 group-hover/service:border-[#00d9ff]/30 group-hover/service:bg-[#00d9ff]/[0.08] group-hover/service:text-[#00d9ff]">
                            →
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

      {/* Section accent */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-px -translate-x-1/2 overflow-hidden bg-white/[0.05]">
        <div className="about-accent-line h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[#00d9ff]/30 to-transparent" />
      </div>
    </section>
  );
}

export default About;