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
        <span
          className={`font-mono text-[10px] font-semibold tracking-wider ${theme.accent}`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span
          className={`font-mono text-[9px] font-medium tracking-[0.12em] ${theme.label}`}
        >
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
