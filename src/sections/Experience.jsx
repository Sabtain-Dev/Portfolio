//src/sections/Experience.jsx

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio.js';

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

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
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
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#00d9ff]/65">
                  Experience overview
                </span>

                <span className="rounded-full border border-white/[0.08] px-3 py-1.5 font-mono text-[9px] text-white/35">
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
                    <p className="font-mono text-[8px] uppercase leading-4 tracking-[0.14em] text-white/30">
                      {item.label}
                    </p>

                    <p className="mt-3 break-words text-sm font-medium leading-5 text-white/75">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 h-px bg-gradient-to-r from-[#00d9ff]/30 via-white/[0.08] to-transparent" />

              <p className="mt-5 max-w-xl text-xs leading-6 text-white/35">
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
                  const period = [
                    experience.startDate,
                    experience.current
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
                                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#00d9ff]/65">
                                  EXPERIENCE {String(index + 1).padStart(2, '0')}
                                </span>

                                {experience.type && (
                                  <span className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[9px] text-white/40">
                                    {experience.type}
                                  </span>
                                )}

                                {experience.current && (
                                  <span className="rounded-full border border-[#00d9ff]/20 bg-[#00d9ff]/[0.06] px-2.5 py-1 font-mono text-[9px] text-[#00d9ff]/80">
                                    Current
                                  </span>
                                )}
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
                                <p className="font-mono text-[10px] leading-5 text-[#00d9ff]/70">
                                  {period}
                                </p>
                              )}

                              {experience.location && (
                                <p className="mt-1 text-xs leading-5 text-white/30">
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
                              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                                Responsibilities
                              </p>

                              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {experience.responsibilities.map(
                                  (responsibility, responsibilityIndex) => (
                                    <li
                                      key={`${experience.id}-responsibility-${responsibilityIndex}`}
                                      className="flex min-w-0 items-start gap-3 text-xs leading-6 text-white/45 sm:text-sm"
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
                              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                                Key Outcomes
                              </p>

                              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                {experience.achievements.map(
                                  (achievement, achievementIndex) => (
                                    <div
                                      key={`${experience.id}-achievement-${achievementIndex}`}
                                      className="rounded-xl border border-white/[0.06] bg-black/20 p-4 text-xs leading-6 text-white/45 transition-colors duration-300 hover:border-[#00d9ff]/15 hover:text-white/65"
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
                                    className="max-w-full break-words rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] leading-4 text-white/40 transition-colors duration-300 hover:border-[#00d9ff]/20 hover:text-[#00d9ff]/80"
                                  >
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