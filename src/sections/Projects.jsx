import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio.js';

const cardThemes = [
  {
    background: 'bg-[linear-gradient(135deg,#10171d_0%,#0b0f13_100%)]',
    cardHover:
      'hover:border-[#00d9ff]/40 hover:shadow-[0_18px_48px_rgba(0,217,255,0.12)]',
    orbit:
      'border-[#00d9ff]/20 shadow-[0_0_0_30px_rgba(0,217,255,0.035)] group-hover:border-[#00d9ff]/40 group-hover:shadow-[0_0_0_38px_rgba(0,217,255,0.05)]',
    accent: 'text-[#00d9ff]',
    headingHover: 'group-hover:text-[#dffaff]',
    label: 'text-sky-200/75',
    button:
      'hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.06] hover:text-[#00d9ff]',
  },
  {
    background: 'bg-[linear-gradient(135deg,#1a141c_0%,#100f15_100%)]',
    cardHover:
      'hover:border-[#c084fc]/40 hover:shadow-[0_18px_48px_rgba(192,132,252,0.12)]',
    orbit:
      'border-[#c084fc]/20 shadow-[0_0_0_30px_rgba(192,132,252,0.035)] group-hover:border-[#c084fc]/40 group-hover:shadow-[0_0_0_38px_rgba(192,132,252,0.05)]',
    accent: 'text-[#d8b4fe]',
    headingHover: 'group-hover:text-[#f3e8ff]',
    label: 'text-fuchsia-100/75',
    button:
      'hover:border-[#c084fc]/30 hover:bg-[#c084fc]/[0.06] hover:text-[#d8b4fe]',
  },
];

function ProjectCard({ project, index }) {
  const theme = cardThemes[index % cardThemes.length];

  return (
    <article
      className={`project-card group relative flex min-h-[312px] min-w-0 flex-col overflow-hidden rounded-[22px] border border-white/[0.12] p-6 transition-all duration-300 hover:-translate-y-1 motion-reduce:transform-none sm:p-7 ${theme.background} ${theme.cardHover}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-28 -right-14 h-56 w-56 rounded-full border transition-all duration-500 group-hover:scale-110 motion-reduce:transform-none ${theme.orbit}`}
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className={`font-mono text-[10px] font-semibold tracking-wider ${theme.accent}`}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`font-mono text-[9px] font-medium tracking-[0.12em] ${theme.label}`}>
          {project.category}
        </span>
      </div>

      <h3
        className={`relative z-10 mt-9 max-w-[470px] text-[2rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white transition-colors duration-300 sm:text-[2.5rem] ${theme.headingHover}`}
      >
        {project.title}
      </h3>

      <p className="relative z-10 mt-5 max-w-[440px] text-[13px] leading-[1.65] text-sky-100/65 sm:text-sm">
        {project.description}
      </p>

      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-4 pt-7">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} repository on GitHub (opens in a new tab)`}
          className={`group/link inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 text-[10px] font-bold tracking-[0.06em] text-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60 ${theme.button}`}
        >
          VIEW REPOSITORY
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={`h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 ${theme.accent}`}
          >
            <path d="M4.5 2.5h9v9h-1.5V5.06L3.53 13.5l-1.06-1.06L10.94 4H4.5V2.5Z" />
          </svg>
        </a>
      </div>
    </article>
  );
}

function StatIcon({ type }) {
  const sharedProps = {
    'aria-hidden': true,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'h-4 w-4',
  };

  if (type === 'repositories') {
    return (
      <svg {...sharedProps}>
        <path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12H7a2 2 0 0 1-2-2V4.5Z" />
        <path d="M5 16.5a2 2 0 0 1 2-2h12M9 8h6m-6 3h6" />
      </svg>
    );
  }

  if (type === 'stars') {
    return (
      <svg {...sharedProps}>
        <path d="m12 3 2.8 5.67 6.26.91-4.53 4.42 1.07 6.24L12 17.3l-5.6 2.94 1.07-6.24L2.94 9.58l6.26-.91L12 3Z" />
      </svg>
    );
  }

  if (type === 'forks') {
    return (
      <svg {...sharedProps}>
        <circle cx="6" cy="5" r="2" />
        <circle cx="18" cy="5" r="2" />
        <circle cx="12" cy="19" r="2" />
        <path d="M6 7v3a3 3 0 0 0 3 3h3m6-6v3a3 3 0 0 1-3 3h-3v4" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" />
      <circle cx="9.5" cy="7" r="3.5" />
      <path d="M17 11a3.5 3.5 0 0 0 0-7m4 16v-1.5a4 4 0 0 0-3-3.87" />
    </svg>
  );
}

function AnimatedStat({ icon, label, value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frameId = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(frameId);
    }

    const duration = 1200;
    let startTime;
    let frameId;

    const animate = (time) => {
      if (startTime === undefined) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 4;

      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition-colors duration-300 hover:border-[#00d9ff]/30 hover:bg-[#00d9ff]/[0.04] sm:px-5">
      <dt className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 sm:text-[10px]">
        <span className="text-[#00d9ff]/80">
          <StatIcon type={icon} />
        </span>
        {label}
      </dt>
      <dd className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">
        {count.toLocaleString()}
      </dd>
    </div>
  );
}

function GitHubStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const username = portfolio.githubStats?.username;

  useEffect(() => {
    const controller = new AbortController();

    async function loadStats() {
      try {
        const profileResponse = await fetch(
          `https://api.github.com/users/${username}`,
          { signal: controller.signal },
        );

        if (!profileResponse.ok) {
          throw new Error(
            `GitHub profile request failed (${profileResponse.status})`,
          );
        }

        const profile = await profileResponse.json();
        const repositoriesResponse = await fetch(
          `${profile.repos_url}?per_page=100`,
          { signal: controller.signal },
        );

        if (!repositoriesResponse.ok) {
          throw new Error(
            `GitHub repositories request failed (${repositoriesResponse.status})`,
          );
        }

        const repositories = await repositoriesResponse.json();

        if (!Array.isArray(repositories)) {
          throw new Error('GitHub returned an invalid repository list');
        }

        setStats([
          {
            label: 'repositories',
            title: 'Public repositories',
            value: profile.public_repos,
          },
          {
            label: 'stars',
            title: 'Total stars',
            value: repositories.reduce(
              (total, repository) => total + repository.stargazers_count,
              0,
            ),
          },
          {
            label: 'forks',
            title: 'Total forks',
            value: repositories.reduce(
              (total, repository) => total + repository.forks_count,
              0,
            ),
          },
          { label: 'followers', title: 'Followers', value: profile.followers },
        ]);
      } catch (loadError) {
        if (loadError.name === 'AbortError') return;

        console.error('Unable to load GitHub stats:', loadError);
        setError('GitHub stats are unavailable right now.');
      }
    }

    loadStats();
    return () => controller.abort();
  }, [username]);

  return (
    <div className="mt-10 sm:mt-12">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00d9ff]/75">
            GitHub Stats
          </h3>
          <p className="mt-1 text-xs text-white/40">
            Account totals from GitHub
          </p>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.035] px-3.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00d9ff]/35 hover:bg-[#00d9ff]/[0.06] hover:text-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d9ff]/60"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-3.5 w-3.5 text-white/70"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.6.82-2.17-.08-.2-.36-1.03.08-2.14 0 0 .67-.21 2.2.83A7.65 7.65 0 0 1 8 5.81c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.83 2.2-.83.44 1.11.16 1.94.08 2.14.51.57.82 1.29.82 2.17 0 3.08-1.87 3.76-3.66 3.96.29.25.54.73.54 1.48v2.21c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span>View GitHub</span>
          <span aria-hidden="true" className="text-[#00d9ff]">↗</span>
        </a>
      </div>

      {stats ? (
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              icon={stat.label}
              label={stat.title}
              value={stat.value}
            />
          ))}
        </dl>
      ) : (
        <p
          className="text-sm text-white/45"
          role={error ? 'alert' : 'status'}
          aria-live="polite"
        >
          {error || 'Loading GitHub stats…'}
        </p>
      )}
    </div>
  );
}

function Projects() {
  const allProjects = Array.isArray(portfolio.projects)
    ? portfolio.projects
    : [];
  const featuredProjectIds = Array.isArray(portfolio.featuredProjectIds)
    ? new Set(portfolio.featuredProjectIds)
    : null;
  const projects = featuredProjectIds
    ? allProjects.filter((project) => featuredProjectIds.has(project.id))
    : allProjects;

  if (!allProjects.length) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <SectionLabel>Selected Projects</SectionLabel>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 max-w-3xl">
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
              A selection of AI and machine learning projects built for
              practical use.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GitHubStats />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 sm:mt-12 sm:gap-5">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id ?? project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;
