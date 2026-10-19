//src/sections/Experience.jsx

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import { SkillIcon } from '../components/SkillMap';
import portfolio from '../data/portfolio.js';

const monthNames = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

function getDateDay(value, boundary) {
  if (typeof value !== 'string' || !value.trim()) return null;

  const dateOnlyMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
      ? Math.floor(date.getTime() / 86400000)
      : null;
  }

  const yearOnlyMatch = value.trim().match(/^(\d{4})$/);
  if (yearOnlyMatch) {
    const year = Number(yearOnlyMatch[1]);
    const date = new Date(Date.UTC(year, boundary === 'end' ? 11 : 0, boundary === 'end' ? 31 : 1));
    return Math.floor(date.getTime() / 86400000);
  }

  const monthYearMatch = value.trim().match(/^([a-z]+)\s+(\d{4})$/i);
  if (monthYearMatch) {
    const month = monthNames.indexOf(monthYearMatch[1].toLowerCase());
    if (month !== -1) {
      const year = Number(monthYearMatch[2]);
      const date = boundary === 'end'
        ? new Date(Date.UTC(year, month + 1, 0))
        : new Date(Date.UTC(year, month, 1));
      return Math.floor(date.getTime() / 86400000);
    }
  }

  return null;
}

function getExperienceStatus(experience) {
  const startDay = getDateDay(experience.startDate, 'start');
  const endDay = getDateDay(experience.endDate, 'end');
  const today = new Date();
  const currentDay = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000,
  );

  if (startDay === null || (experience.endDate && endDay === null)) {
    return 'unknown';
  }
  if (endDay !== null && endDay < startDay) return 'unknown';
  if (startDay > currentDay) return 'upcoming';
  if (endDay !== null && endDay < currentDay) return 'completed';
  if (endDay !== null || experience.current) return 'in-progress';
  return 'unknown';
}

function getTypeStyle(type) {
  const normalizedType = type?.toLowerCase().trim();
  if (normalizedType === 'internship') {
    return 'border-[#00d9ff]/25 bg-[#00d9ff]/[0.06] text-[#00d9ff]/80';
  }
  if (normalizedType === 'job' || normalizedType === 'full-time') {
    return 'border-violet-400/25 bg-violet-400/[0.07] text-violet-300/90';
  }
  if (normalizedType === 'contract' || normalizedType === 'freelance') {
    return 'border-amber-300/25 bg-amber-300/[0.06] text-amber-200/85';
  }
  return 'border-white/[0.08] bg-white/[0.02] text-white/50';
}

function getStatusStyle(status) {
  if (status === 'in-progress') {
    return 'border-[#00d9ff]/25 bg-[#00d9ff]/[0.06] text-[#00d9ff]/85';
  }
  if (status === 'completed') {
    return 'border-emerald-300/20 bg-emerald-300/[0.05] text-emerald-200/75';
  }
  if (status === 'upcoming') {
    return 'border-violet-300/25 bg-violet-300/[0.06] text-violet-200/85';
  }
  return 'border-white/[0.08] bg-white/[0.02] text-white/45';
}

function getStatusLabel(status) {
  if (status === 'in-progress') return 'In progress';
  if (status === 'completed') return 'Completed';
  if (status === 'upcoming') return 'Upcoming';
  return 'Dates unavailable';
}

function getLocationStyle(location) {
  const normalizedLocation = location?.toLowerCase() ?? '';
  if (normalizedLocation.includes('remote')) {
    return 'border-[#00d9ff]/20 bg-[#00d9ff]/[0.04] text-[#00d9ff]/70';
  }
  if (normalizedLocation.includes('hybrid')) {
    return 'border-violet-300/20 bg-violet-300/[0.05] text-violet-200/75';
  }
  if (normalizedLocation.includes('on-site') || normalizedLocation.includes('onsite')) {
    return 'border-amber-300/20 bg-amber-300/[0.05] text-amber-200/75';
  }
  return 'border-white/[0.08] bg-white/[0.02] text-white/50';
}

function Experience() {
  const experiences = portfolio.experience ?? [];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-t border-white/[0.06] px-4 py-24 sm:px-8 sm:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel>Experience / Journey</SectionLabel>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                id="experience-heading"
                className="mt-6 max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]"
              >
                Engineering
                <span className="text-white/35"> through </span>
                <span className="text-[#00d9ff]">experience.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/45 sm:text-base sm:leading-8">
                Practical experience developing machine learning solutions,
                evaluating models, and building software systems.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="relative flex h-2.5 w-2.5"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d9ff]/30 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00d9ff]" />
                </span>

                <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/40">
                  Professional journey
                </span>
              </div>
            </Reveal>
          </div>

          {/* Timeline summary */}
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015] p-5 sm:p-7 lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-28 w-28 border-r border-t border-[#00d9ff]/15"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.22em] text-[#00d9ff]/65">
                  Experience overview
                </span>

                <span className="rounded-full border border-fuchsia-300/20 bg-fuchsia-300/[0.05] px-3 py-1.5 font-mono text-[length:var(--section-label-font-size)] text-fuchsia-200/75">
                  {String(experiences.length).padStart(2, '0')} RECORDS
                </span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  {
                    label: 'Primary domain',
                    value: 'Machine Learning',
                  },
                  {
                    label: 'Engineering',
                    value: 'AI Systems',
                  },
                  {
                    label: 'Approach',
                    value: 'End-to-end',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 rounded-2xl border border-white/[0.06] bg-black/20 p-4 sm:p-5"
                  >
                    <p className="font-mono text-[length:var(--section-label-font-size)] uppercase leading-5 tracking-[0.14em] text-white/30">
                      {item.label}
                    </p>

                    <p className="mt-3 break-words text-base font-medium leading-6 text-white/75">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 h-px bg-gradient-to-r from-[#00d9ff]/30 via-white/[0.08] to-transparent" />

              <p className="mt-5 max-w-xl text-[length:var(--section-copy-font-size)] leading-6 text-white/35">
                Each role represents an opportunity to connect technical
                knowledge with practical engineering challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Experience timeline */}
        <div className="mt-16 sm:mt-20">
          {experiences.length > 0 ? (
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute bottom-5 left-[7px] top-5 w-px bg-gradient-to-b from-[#00d9ff]/40 via-white/[0.1] to-transparent sm:left-[11px]"
              />

              <div className="space-y-6 sm:space-y-8">
                {experiences.map((experience, index) => {
                  const status = getExperienceStatus(experience);
                  const period = [
                    experience.startDate,
                    !experience.endDate && status === 'in-progress'
                      ? 'Present'
                      : experience.endDate,
                  ]
                    .filter(Boolean)
                    .join(' — ');

                  return (
                    <Reveal
                      key={experience.id ?? `${experience.company}-${index}`}
                      delay={Math.min(index * 0.08, 0.24)}
                    >
                      <article className="group relative pl-8 sm:pl-10">
                        {/* Timeline marker */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-7 z-10 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#00d9ff]/35 bg-[#050505] sm:left-[5px] sm:top-8"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00d9ff]/70 transition-transform duration-300 group-hover:scale-150" />
                        </span>

                        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015] p-5 transition-colors duration-300 hover:border-[#00d9ff]/20 hover:bg-white/[0.025] sm:p-7 lg:p-9">
                          <div
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 top-0 w-px origin-bottom scale-y-0 bg-[#00d9ff] transition-transform duration-500 group-hover:scale-y-100"
                          />

                          {/* Role header */}
                          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-[#00d9ff]/65">
                                  EXPERIENCE {String(index + 1).padStart(2, '0')}
                                </span>

                                {experience.type && (
                                  <span className={`rounded-full border px-2.5 py-1 font-mono text-[length:var(--section-label-font-size)] ${getTypeStyle(experience.type)}`}>
                                    {experience.type}
                                  </span>
                                )}

                                <span className={`rounded-full border px-2.5 py-1 font-mono text-[length:var(--section-label-font-size)] ${getStatusStyle(status)}`}>
                                    {getStatusLabel(status)}
                                  </span>
                              </div>

                              <h3 className="mt-4 break-words text-xl font-semibold leading-snug tracking-[-0.025em] text-white sm:text-2xl lg:text-3xl">
                                {experience.role}
                              </h3>

                              <p className="mt-2 break-words text-sm leading-6 text-white/55 sm:text-base">
                                {experience.company}
                              </p>
                            </div>

                            <div className="shrink-0 lg:max-w-[240px] lg:text-right">
                              {period && (
                                <p className="font-mono text-[length:var(--section-label-font-size)] leading-5 text-[#00d9ff]/70">
                                  {period}
                                </p>
                              )}

                              {experience.location && (
                                <p className={`mt-1 inline-flex rounded-full border px-2.5 py-1 font-mono text-[length:var(--section-label-font-size)] leading-5 ${getLocationStyle(experience.location)}`}>
                                  {experience.location}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Role description */}
                          {experience.description && (
                            <p className="mt-6 max-w-4xl text-sm leading-7 text-white/45 sm:leading-8">
                              {experience.description}
                            </p>
                          )}

                          {/* Responsibilities */}
                          {experience.responsibilities?.length > 0 && (
                            <div className="mt-7 border-t border-white/[0.06] pt-6">
                              <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/30">
                                Responsibilities
                              </p>

                              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {experience.responsibilities.map(
                                  (responsibility, responsibilityIndex) => (
                                    <li
                                      key={`${experience.id}-responsibility-${responsibilityIndex}`}
                                      className="flex min-w-0 items-start gap-3 text-[length:var(--section-copy-font-size)] leading-6 text-white/45"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#00d9ff]/60"
                                      />

                                      <span className="min-w-0">
                                        {responsibility}
                                      </span>
                                    </li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}

                          {/* Achievements */}
                          {experience.achievements?.length > 0 && (
                            <div className="mt-7 border-t border-white/[0.06] pt-6">
                              <p className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/30">
                                Key Outcomes
                              </p>

                              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                {experience.achievements.map(
                                  (achievement, achievementIndex) => (
                                    <div
                                      key={`${experience.id}-achievement-${achievementIndex}`}
                                      className="rounded-xl border border-white/[0.06] bg-black/20 p-4 text-[length:var(--section-copy-font-size)] leading-6 text-white/45 transition-colors duration-300 hover:border-[#00d9ff]/15 hover:text-white/65"
                                    >
                                      {achievement}
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          )}

                          {/* Technologies */}
                          {experience.technologies?.length > 0 && (
                            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-6">
                              {experience.technologies.map(
                                (technology) => (
                                  <span
                                    key={technology}
                                    className="group/skill inline-flex max-w-full items-center gap-2 rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2 font-mono text-[length:var(--section-label-font-size)] leading-5 text-white/55 transition-colors duration-200 hover:border-[#00d9ff]/30 hover:text-[#00d9ff]"
                                  >
                                    <SkillIcon label={technology} />
                                    {technology}
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="rounded-2xl border border-white/[0.08] p-6 text-sm text-white/45">
              Experience details have not been added yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;