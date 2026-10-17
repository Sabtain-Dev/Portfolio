// src/sections/Projects.jsx

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio.js';

function getProjectLinks(project) {
  if (Array.isArray(project.links)) {
    return project.links.filter(
      (link) =>
        link?.url &&
        typeof link.url === 'string' &&
        /^(https?:\/\/|mailto:)/i.test(link.url),
    );
  }

  const links = [];

  if (project.github) {
    links.push({ type: 'GitHub', url: project.github });
  }

  if (project.liveDemo || project.demo) {
    links.push({
      type: 'Live Demo',
      url: project.liveDemo || project.demo,
    });
  }

  if (project.huggingFace || project.hfModel) {
    links.push({
      type: 'Hugging Face',
      url: project.huggingFace || project.hfModel,
    });
  }

  if (project.youtube) {
    links.push({ type: 'YouTube', url: project.youtube });
  }

  return links.filter(
    (link) =>
      typeof link.url === 'string' &&
      /^(https?:\/\/|mailto:)/i.test(link.url),
  );
}

function getProjectStack(project) {
  const stack =
    project.stack || project.technologies || project.tech || [];

  return Array.isArray(stack) ? stack : [];
}

function getProjectMetrics(project) {
  const metrics = project.metrics || project.highlights || [];

  return Array.isArray(metrics) ? metrics : [];
}

function getProjectCategory(project) {
  return (
    project.category ||
    project.type ||
    project.domain ||
    'AI / ENGINEERING'
  );
}

function getProjectDescription(project) {
  return (
    project.description ||
    project.summary ||
    project.overview ||
    ''
  );
}

function getProjectFlow(project) {
  if (Array.isArray(project.systemFlow) && project.systemFlow.length) {
    return project.systemFlow;
  }

  return [
    { type: 'INPUT', label: 'Input', detail: 'User request' },
    {
      type: 'PROCESS',
      label: 'Processing',
      detail: 'Application logic',
    },
    { type: 'OUTPUT', label: 'Output', detail: 'System result' },
  ];
}

function ProjectLinks({ project }) {
  const links = getProjectLinks(project);

  if (!links.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link, index) => (
        <a
          key={`${project.id || project.title}-${link.type}-${index}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.type}: ${project.title} (opens in a new tab)`}
          className="group/link inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-white/60 transition-colors hover:border-[#00d9ff]/40 hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60"
        >
          {link.type}
          <span
            aria-hidden="true"
            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

function ProjectSystemFlow({ project, featured = false }) {
  const flowRef = useRef(null);
  const stages = getProjectFlow(project);

  useGSAP(
    () => {
      const stageElements = gsap.utils.toArray(
        '.system-stage',
        flowRef.current,
      );

      if (!stageElements.length) return;

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (reducedMotion) {
        gsap.set(stageElements, {
          opacity: 1,
          scale: 1,
          boxShadow: '0 0 12px rgba(0, 217, 255, 0.16)',
          borderColor: 'rgba(0, 217, 255, 0.3)',
        });

        return;
      }

      gsap.set(stageElements, {
        opacity: 0.76,
        scale: 0.99,
        boxShadow: '0 0 0 rgba(0, 217, 255, 0)',
        borderColor: 'rgba(255, 255, 255, 0.14)',
      });

      const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.7,
      });

      stageElements.forEach((stage, index) => {
        timeline.to(
          stage,
          {
            opacity: 1,
            scale: 1,
            boxShadow:
              '0 0 18px rgba(0, 217, 255, 0.24), inset 0 0 12px rgba(0, 217, 255, 0.06)',
            borderColor: 'rgba(0, 217, 255, 0.65)',
            duration: 0.32,
            ease: 'power2.out',
          },
          index === 0 ? 0 : '+=0.08',
        );

        timeline.to(stage, {
          opacity: 0.82,
          scale: 0.995,
          boxShadow: '0 0 7px rgba(0, 217, 255, 0.1)',
          borderColor: 'rgba(0, 217, 255, 0.22)',
          duration: 0.28,
          ease: 'power1.inOut',
        });
      });

      return () => timeline.kill();
    },
    {
      scope: flowRef,
      dependencies: [project.id, featured, stages.length],
    },
  );

  return (
    <div
      ref={flowRef}
      role="group"
      aria-label={`${project.title} system architecture`}
      className="relative min-w-0 rounded-2xl border border-white/[0.09] bg-[#080808]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/[0.09] blur-[65px]"
      />

      <div className="relative z-10 min-w-0 p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 sm:text-[11px]">
              System Architecture
            </p>

            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00d9ff] sm:text-[11px]">
              {featured ? 'Vertical Data Flow' : 'Data Flow Pipeline'}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#00d9ff] shadow-[0_0_10px_rgba(0,217,255,0.9)]"
            />

            <span className="font-mono text-[10px] uppercase tracking-wider text-white/55 sm:text-[11px]">
              {String(stages.length).padStart(2, '0')} stages
            </span>
          </div>
        </div>

        <div
          className={`mt-4 grid min-w-0 grid-cols-2 gap-2 ${
            featured ? 'sm:gap-2.5' : 'sm:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {stages.map((stage, index) => (
            <div
              key={`${stage.label}-${index}`}
              className="system-stage relative flex min-h-[76px] min-w-0 flex-col items-center justify-center rounded-xl border border-white/[0.14] bg-black/75 px-2 py-3 text-center sm:min-h-[84px] sm:px-3"
            >
              <span className="absolute left-2 top-2 font-mono text-[9px] text-[#00d9ff]/65">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="mt-1 break-words font-mono text-[10px] uppercase leading-tight tracking-[0.1em] text-[#00d9ff]/90 sm:text-[11px]">
                {stage.type}
              </span>

              <span className="mt-1.5 break-words text-sm font-semibold leading-snug text-white sm:text-base">
                {stage.label}
              </span>

              {stage.detail && (
                <span className="mt-1.5 break-words text-xs leading-relaxed text-white/60 sm:text-[13px]">
                  {stage.detail}
                </span>
              )}

              <span
                aria-hidden="true"
                className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#00d9ff]/80 shadow-[0_0_9px_rgba(0,217,255,0.8)]"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.1] pt-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 sm:text-[10px]">
            Input → Processing → Output
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#00d9ff]/80 sm:text-[10px]">
            Architecture
          </span>
        </div>
      </div>
    </div>
  );
}

function FeaturedProject({ project, index }) {
  const metrics = getProjectMetrics(project);
  const stack = getProjectStack(project);

  return (
    <article className="project-featured group/featured min-w-0 overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-white/[0.02] p-3 transition-colors duration-500 hover:border-[#00d9ff]/25 sm:p-4">
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[1fr_1.1fr] lg:gap-6">
        <ProjectSystemFlow project={project} featured />

        <div className="flex min-w-0 flex-col justify-between p-3 sm:p-6 lg:p-7">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00d9ff]/75">
                Featured System
              </span>

              <span className="font-mono text-[11px] text-white/35">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.15em] text-white/40">
              {getProjectCategory(project)}
            </p>

            <h3 className="mt-3 break-words text-3xl font-semibold leading-tight tracking-[-0.035em] text-white transition-colors group-hover/featured:text-[#00d9ff] sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-5 text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
              {getProjectDescription(project)}
            </p>

            {stack.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {stack.map((technology, index) => (
                  <span
                    key={`${technology}-${index}`}
                    className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-white/60 transition-colors group-hover/featured:border-[#00d9ff]/20"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            {metrics.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {metrics.slice(0, 4).map((metric, index) => (
                  <div
                    key={`${metric}-${index}`}
                    className="rounded-xl border border-white/[0.08] bg-black/20 p-3.5"
                  >
                    <p className="text-sm leading-6 text-white/60">
                      {metric}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5">
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, index }) {
  const metrics = getProjectMetrics(project);

  return (
    <article className="project-card group/card flex h-full min-w-0 flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-white/[0.02] p-3 transition-colors duration-500 hover:border-[#00d9ff]/25 sm:p-4">
      <div className="min-w-0">
        <ProjectSystemFlow project={project} />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#00d9ff]/75 sm:text-[11px]">
            {getProjectCategory(project)}
          </span>

          <span className="font-mono text-[11px] text-white/35">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-4 break-words text-2xl font-semibold leading-tight tracking-[-0.025em] text-white transition-colors group-hover/card:text-[#00d9ff] sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-white/55 sm:text-base sm:leading-7">
          {getProjectDescription(project)}
        </p>

        {metrics.length > 0 && (
          <div className="mt-5 space-y-2">
            {metrics.slice(0, 3).map((metric, index) => (
              <div
                key={`${metric}-${index}`}
                className="border-l border-[#00d9ff]/35 pl-3 text-sm leading-6 text-white/55"
              >
                {metric}
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const sectionRef = useRef(null);
  const projects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : [];

  const featuredProjects = projects.filter(
    (project) => project.featured === true,
  );

  const regularProjects = projects.filter(
    (project) => project.featured !== true,
  );

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      const featuredElements = gsap.utils.toArray(
        '.project-featured',
        sectionRef.current,
      );

      const regularElements = gsap.utils.toArray(
        '.project-card',
        sectionRef.current,
      );

      if (reducedMotion) {
        gsap.set([...featuredElements, ...regularElements], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      if (featuredElements.length) {
        gsap.fromTo(
          featuredElements,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          },
        );
      }

      if (regularElements.length) {
        gsap.fromTo(
          regularElements,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: regularElements[0],
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          },
        );
      }
    },
    {
      scope: sectionRef,
      dependencies: [projects.length, featuredProjects.length],
    },
  );

  if (!projects.length) return null;

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-4 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel>Selected Projects</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d9ff]/70 sm:text-[11px]">
                Systems / Applications / Research
              </p>

              <h2
                id="projects-heading"
                className="mt-4 text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
              >
                Built to solve
                <span className="text-white/40"> real problems.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                A selection of AI, machine learning, backend, and full-stack
                systems developed through practical engineering work.
              </p>
            </div>
          </Reveal>
        </div>

        {featuredProjects.length > 0 && (
          <div className="mt-12 space-y-5 sm:mt-16">
            {featuredProjects.map((project, index) => (
              <FeaturedProject
                key={project.id ?? project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        {regularProjects.length > 0 && (
          <div
            className={`project-grid grid min-w-0 gap-5 md:grid-cols-2 ${
              featuredProjects.length > 0 ? 'mt-5' : 'mt-12 sm:mt-16'
            }`}
          >
            {regularProjects.map((project, index) => (
              <ProjectCard
                key={project.id ?? project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        <div className="mt-10 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
            Project Archive
          </span>

          <span className="font-mono text-[11px] text-white/40">
            {projects.length} {projects.length === 1 ? 'SYSTEM' : 'SYSTEMS'}
          </span>
        </div>
      </div>
    </section>
  );
}

export default Projects;