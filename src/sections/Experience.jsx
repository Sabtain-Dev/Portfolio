import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';
import portfolio from '../data/portfolio';

function Experience() {
  const sectionRef = useRef(null);

  const experiences = portfolio.experience ?? [];

  useGSAP(
    () => {
      const items = gsap.utils.toArray('.experience-item');

      if (!items.length) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(items, {
          opacity: 1,
          y: 0,
        });

        return;
      }

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    {
      scope: sectionRef,
    }
  );

  if (!experiences.length) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative px-4 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <SectionLabel>Experience</SectionLabel>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          {/* Section introduction */}
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#00d9ff]/60">
                Engineering Journey
              </p>

              <h2 className="mt-4 max-w-md text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl">
                Experience shaped by
                <span className="block text-white/35">
                  building real systems.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/45 sm:text-base sm:leading-8">
                A record of the environments, responsibilities, and
                technologies that have shaped my engineering experience.
              </p>
            </div>
          </Reveal>

          {/* Experience timeline */}
          <div className="relative">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/[0.08] sm:left-[9px]" />

            <div className="space-y-10 sm:space-y-12">
              {experiences.map((experience, index) => (
                <article
                  key={experience.id ?? `${experience.company}-${index}`}
                  className="experience-item relative pl-8 sm:pl-12"
                >
                  {/* Timeline node */}
                  <div className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#00d9ff]/30 bg-[#050505] sm:h-[19px] sm:w-[19px]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        experience.current
                          ? 'bg-[#00d9ff] shadow-[0_0_12px_#00d9ff]'
                          : 'bg-white/30'
                      }`}
                    />
                  </div>

                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#00d9ff]/20 hover:bg-white/[0.035] sm:p-7">
                    {/* Top metadata */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00d9ff]/65">
                          {experience.type || 'Professional Experience'}
                        </p>

                        <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                          {experience.role}
                        </h3>

                        <p className="mt-1 text-sm text-white/45">
                          {experience.company}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30 sm:text-right">
                          {experience.startDate}
                          {' — '}
                          {experience.current
                            ? 'Present'
                            : experience.endDate || 'Present'}
                        </p>

                        {experience.location && (
                          <p className="mt-1 text-xs text-white/25 sm:text-right">
                            {experience.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {experience.description && (
                      <p className="mt-6 max-w-2xl text-sm leading-7 text-white/45">
                        {experience.description}
                      </p>
                    )}

                    {/* Responsibilities */}
                    {experience.responsibilities?.length > 0 && (
                      <div className="mt-6">
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                          Responsibilities
                        </p>

                        <ul className="mt-3 space-y-2">
                          {experience.responsibilities.map(
                            (responsibility) => (
                              <li
                                key={responsibility}
                                className="flex gap-3 text-xs leading-6 text-white/45 sm:text-sm"
                              >
                                <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[#00d9ff]/60" />

                                <span>{responsibility}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Achievements */}
                    {experience.achievements?.length > 0 && (
                      <div className="mt-6 border-t border-white/[0.06] pt-5">
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                          Key Outcomes
                        </p>

                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {experience.achievements.map((achievement) => (
                            <div
                              key={achievement}
                              className="rounded-xl border border-white/[0.06] bg-black/20 p-3 text-xs leading-5 text-white/45"
                            >
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technologies */}
                    {experience.technologies?.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] text-white/40 transition-colors duration-300 group-hover:border-[#00d9ff]/15 group-hover:text-white/55"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;