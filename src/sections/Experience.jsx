//src/sections/Experience.jsx


import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import { SkillIcon } from '../components/SkillMap';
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
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">

          <div>
            <Reveal>
              <SectionLabel>Experience / Journey</SectionLabel>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                id="experience-heading"
                className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]"
              >
                Engineering
                <span className="text-white/35"> through </span>
                <span className="text-[#00d9ff]">experience.</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="max-w-md text-sm leading-7 text-white/45 sm:text-base sm:leading-8 lg:pb-2">
              Building practical solutions through machine learning,
              software development, and hands-on engineering experience.
            </p>
          </Reveal>
        </div>

        {/* Experience cards */}
        {experiences.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">

            {experiences.map((experience, index) => {
              const period = [
                experience.startDate,
                experience.endDate || (experience.current ? 'Present' : ''),
              ]
                .filter(Boolean)
                .join(' — ');

              return (
                <Reveal
                  key={experience.id ?? `${experience.company}-${index}`}
                  delay={Math.min(index * 0.1, 0.2)}
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015] p-5 transition-all duration-300 hover:border-[#00d9ff]/25 hover:bg-white/[0.025] sm:p-7 lg:p-8">

                    {/* Decorative accent */}
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-px w-0 bg-[#00d9ff] transition-all duration-500 group-hover:w-full"
                    />

                    {/* Card header */}
                    <div className="flex flex-col gap-5">

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        <span className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-[#00d9ff]/65">
                          EXPERIENCE {String(index + 1).padStart(2, '0')}
                        </span>

                        {experience.type && (
                          <span className="rounded-full border border-[#00d9ff]/20 bg-[#00d9ff]/[0.05] px-3 py-1 font-mono text-[length:var(--section-label-font-size)] text-[#00d9ff]/75">
                            {experience.type}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em] text-white sm:text-2xl">
                          {experience.role}
                        </h3>

                        <p className="mt-2 text-sm font-medium leading-6 text-white/55 sm:text-base">
                          {experience.company}
                        </p>
                      </div>

                      {/* Employment details */}
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/[0.06] py-4">

                        {period && (
                          <div className="flex items-center gap-2">
                            <span className="text-[#00d9ff]/65">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                className="h-4 w-4"
                              >
                                <rect x="3" y="5" width="18" height="16" rx="2" />
                                <path d="M16 3v4M8 3v4M3 10h18" />
                              </svg>
                            </span>

                            <span className="font-mono text-[length:var(--section-label-font-size)] text-white/50">
                              {period}
                            </span>
                          </div>
                        )}

                        {experience.location && (
                          <div className="flex items-center gap-2">
                            <span className="text-[#00d9ff]/65">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                className="h-4 w-4"
                              >
                                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                                <circle cx="12" cy="10" r="2.5" />
                              </svg>
                            </span>

                            <span className="font-mono text-[length:var(--section-label-font-size)] text-white/50">
                              {experience.location}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {experience.description && (
                      <p className="mt-5 text-sm leading-7 text-white/50 sm:text-[15px]">
                        {experience.description}
                      </p>
                    )}

                    {/* Responsibilities */}
                    {experience.responsibilities?.length > 0 && (
                      <div className="mt-7">
                        <h4 className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/35">
                          Responsibilities
                        </h4>

                        <ul className="mt-4 space-y-3">
                          {experience.responsibilities.map(
                            (responsibility, responsibilityIndex) => (
                              <li
                                key={`${experience.id}-responsibility-${responsibilityIndex}`}
                                className="flex items-start gap-3 text-sm leading-6 text-white/55"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d9ff]/70"
                                />

                                <span>{responsibility}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Achievements */}
                    {experience.achievements?.length > 0 && (
                      <div className="mt-7 rounded-2xl border border-[#00d9ff]/10 bg-[#00d9ff]/[0.035] p-4 sm:p-5">
                        <h4 className="font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-[#00d9ff]/65">
                          Key Achievements
                        </h4>

                        <ul className="mt-3 space-y-2">
                          {experience.achievements.map(
                            (achievement, achievementIndex) => (
                              <li
                                key={`${experience.id}-achievement-${achievementIndex}`}
                                className="flex items-start gap-3 text-sm leading-6 text-white/65"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d9ff]"
                                />

                                <span>{achievement}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Technologies */}
                    {experience.technologies?.length > 0 && (
                      <div className="mt-auto border-t border-white/[0.06] pt-6">
                        <h4 className="mb-4 font-mono text-[length:var(--section-label-font-size)] uppercase tracking-[0.18em] text-white/35">
                          Technologies
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/[0.08] bg-black/20 px-3 py-2 font-mono text-[length:var(--section-label-font-size)] leading-5 text-white/55 transition-colors duration-200 hover:border-[#00d9ff]/30 hover:text-[#00d9ff]"
                            >
                              <SkillIcon label={technology} />
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </article>
                </Reveal>
              );
            })}

          </div>
        ) : (
          <p className="rounded-2xl border border-white/[0.08] p-6 text-sm text-white/45">
            Experience details have not been added yet.
          </p>
        )}

      </div>
    </section>
  );
}

export default Experience;