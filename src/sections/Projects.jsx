// src/sections/Projects.jsx

import { useRef } from 'react';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio';

function getProjectLinks(project) {
  if (Array.isArray(project.links)) {
    return project.links.filter((link) => link?.url);
  }

  const links = [];

  if (project.github) {
    links.push({
      type: 'GitHub',
      url: project.github,
    });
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
    links.push({
      type: 'YouTube',
      url: project.youtube,
    });
  }

  return links;
}

function getProjectStack(project) {
  return project.stack || project.technologies || project.tech || [];
}

function getProjectMetrics(project) {
  return project.metrics || project.highlights || [];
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

function ProjectLinks({ project }) {
  const links = getProjectLinks(project);

  if (!links.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={`${project.id || project.title}-${link.type}`}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 transition-all duration-300 hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.06] hover:text-[#00d9ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
        >
          {link.type}

          <span className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

function ProjectVisual({ project, featured = false }) {
  const stack = getProjectStack(project);

  const hoverGroup = featured
    ? 'group-hover/featured'
    : 'group-hover/card';

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#080808] transition-all duration-700 ${
        featured
          ? 'min-h-[300px] sm:min-h-[380px]'
          : 'min-h-[230px] sm:min-h-[260px]'
      } ${
        featured
          ? 'group-hover/featured:border-[#00d9ff]/25'
          : 'group-hover/card:border-[#00d9ff]/25'
      }`}
    >
      {/* Spatial background */}
      <div
        className={`pointer-events-none absolute inset-0 opacity-60 transition-all duration-700 ${
          featured
            ? 'group-hover/featured:scale-105 group-hover/featured:opacity-80'
            : 'group-hover/card:scale-105 group-hover/card:opacity-80'
        }`}
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: featured ? '52px 52px' : '42px 42px',
        }}
      />

      {/* System glow */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,217,255,0.12),transparent_48%)] opacity-70 transition-all duration-700 ${
          featured
            ? 'group-hover/featured:scale-110 group-hover/featured:opacity-100'
            : 'group-hover/card:scale-110 group-hover/card:opacity-100'
        }`}
      />

      {/* Technical frame */}
      <div className="absolute inset-5 rounded-xl border border-white/[0.06]" />

      <div className="absolute left-8 top-8 font-mono text-[8px] uppercase tracking-[0.25em] text-white/20">
        SYSTEM / PROJECT
      </div>

      <div className="absolute right-8 top-8 font-mono text-[8px] uppercase tracking-[0.2em] text-[#00d9ff]/35">
        {getProjectCategory(project)}
      </div>

      {/* Abstract system visualization */}
      <div
        className={`absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 sm:h-44 sm:w-44 ${
          featured
            ? 'group-hover/featured:scale-110 group-hover/featured:rotate-6'
            : 'group-hover/card:scale-110 group-hover/card:rotate-6'
        }`}
      >
        {/* Outer orbit */}
        <div
          className={`absolute inset-0 rounded-full border border-[#00d9ff]/15 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:border-[#00d9ff]/25'
              : 'group-hover/card:border-[#00d9ff]/25'
          }`}
        />

        {/* Middle orbit */}
        <div
          className={`absolute inset-[16%] rounded-full border border-[#00d9ff]/20 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:border-[#00d9ff]/35'
              : 'group-hover/card:border-[#00d9ff]/35'
          }`}
        />

        {/* Inner orbit */}
        <div
          className={`absolute inset-[32%] rounded-full border border-[#00d9ff]/25 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:border-[#00d9ff]/45'
              : 'group-hover/card:border-[#00d9ff]/45'
          }`}
        />

        {/* Core */}
        <div
          className={`absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff]/10 ring-1 ring-[#00d9ff]/35 shadow-[0_0_35px_rgba(0,217,255,0.15)] transition-all duration-500 ${
            featured
              ? 'group-hover/featured:scale-125 group-hover/featured:bg-[#00d9ff]/15 group-hover/featured:shadow-[0_0_55px_rgba(0,217,255,0.3)]'
              : 'group-hover/card:scale-125 group-hover/card:bg-[#00d9ff]/15 group-hover/card:shadow-[0_0_55px_rgba(0,217,255,0.3)]'
          }`}
        >
          <span
            className={`absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d9ff] shadow-[0_0_16px_#00d9ff] transition-all duration-500 ${
              featured
                ? 'group-hover/featured:scale-125'
                : 'group-hover/card:scale-125'
            }`}
          />
        </div>

        {/* Data points */}
        <span
          className={`absolute left-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]/80 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:scale-150 group-hover/featured:shadow-[0_0_10px_#00d9ff]'
              : 'group-hover/card:scale-150 group-hover/card:shadow-[0_0_10px_#00d9ff]'
          }`}
        />

        <span
          className={`absolute right-[12%] top-[20%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]/60 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:scale-150 group-hover/featured:shadow-[0_0_10px_#00d9ff]'
              : 'group-hover/card:scale-150 group-hover/card:shadow-[0_0_10px_#00d9ff]'
          }`}
        />

        <span
          className={`absolute bottom-[17%] left-[24%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]/70 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:scale-150 group-hover/featured:shadow-[0_0_10px_#00d9ff]'
              : 'group-hover/card:scale-150 group-hover/card:shadow-[0_0_10px_#00d9ff]'
          }`}
        />

        <span
          className={`absolute bottom-[28%] right-[17%] h-1.5 w-1.5 rounded-full bg-[#00d9ff]/50 transition-all duration-500 ${
            featured
              ? 'group-hover/featured:scale-150 group-hover/featured:shadow-[0_0_10px_#00d9ff]'
              : 'group-hover/card:scale-150 group-hover/card:shadow-[0_0_10px_#00d9ff]'
          }`}
        />

        {/* Signal lines */}
        <div
          className={`absolute left-[9%] top-[31%] h-px w-[32%] rotate-[8deg] bg-gradient-to-r from-[#00d9ff]/50 to-transparent transition-all duration-500 ${
            featured
              ? 'group-hover/featured:from-[#00d9ff]/80'
              : 'group-hover/card:from-[#00d9ff]/80'
          }`}
        />

        <div
          className={`absolute right-[10%] top-[22%] h-px w-[30%] -rotate-[25deg] bg-gradient-to-r from-[#00d9ff]/40 to-transparent transition-all duration-500 ${
            featured
              ? 'group-hover/featured:from-[#00d9ff]/70'
              : 'group-hover/card:from-[#00d9ff]/70'
          }`}
        />

        <div
          className={`absolute bottom-[22%] left-[22%] h-px w-[30%] -rotate-[28deg] bg-gradient-to-r from-[#00d9ff]/40 to-transparent transition-all duration-500 ${
            featured
              ? 'group-hover/featured:from-[#00d9ff]/70'
              : 'group-hover/card:from-[#00d9ff]/70'
          }`}
        />
      </div>

      {/* Technology signal */}
      <div className="absolute bottom-7 left-8 right-8">
        <div className="flex flex-wrap gap-1.5">
          {stack.slice(0, featured ? 6 : 4).map((technology) => (
            <span
              key={technology}
              className={`rounded-full border border-white/[0.07] bg-black/40 px-2 py-1 font-mono text-[8px] text-white/30 backdrop-blur-sm transition-all duration-300 ${
                featured
                  ? 'group-hover/featured:border-[#00d9ff]/20 group-hover/featured:text-white/55'
                  : 'group-hover/card:border-[#00d9ff]/20 group-hover/card:text-white/55'
              }`}
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedProject({ project }) {
  const metrics = getProjectMetrics(project);
  const stack = getProjectStack(project);

  return (
    <article className="project-featured group/featured relative overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-white/[0.018] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-white/[0.025] sm:p-4">
      <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <ProjectVisual project={project} featured />

        <div className="flex flex-col justify-between p-4 sm:p-7 lg:p-8">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00d9ff]/65">
                Featured System
              </span>

              <span className="font-mono text-[9px] text-white/20">
                01
              </span>
            </div>

            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
              {getProjectCategory(project)}
            </p>

            <h3 className="mt-3 max-w-xl text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-white transition-colors duration-300 group-hover/featured:text-[#00d9ff] sm:text-4xl lg:text-[2.8rem]">
              {project.title}
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45 sm:text-base sm:leading-8">
              {getProjectDescription(project)}
            </p>

            {stack.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] text-white/40 transition-colors duration-300 group-hover/featured:border-[#00d9ff]/15 group-hover/featured:text-white/55"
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
                {metrics.slice(0, 4).map((metric) => (
                  <div
                    key={metric}
                    className="rounded-xl border border-white/[0.07] bg-black/20 p-3 transition-colors duration-300 group-hover/featured:border-white/[0.1]"
                  >
                    <p className="text-xs leading-5 text-white/45">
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
    <article className="project-card group/card relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-white/[0.018] p-3 transition-all duration-500 hover:-translate-y-1 hover:border-[#00d9ff]/25 hover:bg-white/[0.025] sm:p-4">
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#00d9ff]/60">
            {getProjectCategory(project)}
          </span>

          <span className="font-mono text-[8px] text-white/20">
            {String(index + 2).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.025em] text-white transition-colors duration-300 group-hover/card:text-[#00d9ff] sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 line-clamp-4 text-xs leading-6 text-white/40 sm:text-sm">
          {getProjectDescription(project)}
        </p>

        {metrics.length > 0 && (
          <div className="mt-5 space-y-1.5">
            {metrics.slice(0, 2).map((metric) => (
              <div
                key={metric}
                className="border-l border-[#00d9ff]/25 pl-3 text-[10px] leading-5 text-white/35 transition-colors duration-300 group-hover/card:border-[#00d9ff]/45 group-hover/card:text-white/45"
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

  const projects = portfolio.projects ?? [];

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set('.project-featured, .project-card', {
          opacity: 1,
          y: 0,
        });

        return;
      }

      gsap.fromTo(
        '.project-featured',
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        '.project-card',
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    {
      scope: sectionRef,
    }
  );

  if (!projects.length) {
    return null;
  }

  const [featuredProject, ...remainingProjects] = projects;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative px-4 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section heading */}
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel>Selected Projects</SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#00d9ff]/60">
                Systems / Applications / Research
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Built to solve
                <span className="text-white/35"> real problems.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/40 sm:text-base sm:leading-8">
                A selection of AI, machine learning, backend, and full-stack
                systems developed through practical engineering work.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Featured project */}
        <div className="mt-12 sm:mt-16">
          <FeaturedProject project={featuredProject} />
        </div>

        {/* Remaining projects */}
        {remainingProjects.length > 0 && (
          <div className="project-grid mt-4 grid gap-4 md:grid-cols-2">
            {remainingProjects.map((project, index) => (
              <ProjectCard
                key={project.id ?? project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Project count */}
        <div className="mt-10 flex items-center justify-between border-t border-white/[0.07] pt-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/20">
            Project Archive
          </span>

          <span className="font-mono text-[9px] text-white/25">
            {projects.length}{' '}
            {projects.length === 1 ? 'SYSTEM' : 'SYSTEMS'}
          </span>
        </div>
      </div>
    </section>
  );
}

export default Projects;