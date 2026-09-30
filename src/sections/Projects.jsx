//src/sections/Projects.jsx

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import projects from '../data/projects';

function Projects() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray('.project-row');

      rows.forEach((row) => {
        const title = row.querySelector('.project-title');
        const arrow = row.querySelector('.project-arrow');
        const number = row.querySelector('.project-number');

        const enter = () => {
          gsap.to(title, {
            x: 12,
            color: '#00d9ff',
            duration: 0.25,
            ease: 'power2.out',
          });

          gsap.to(arrow, {
            x: 8,
            color: '#00d9ff',
            duration: 0.25,
            ease: 'power2.out',
          });

          gsap.to(number, {
            color: '#00d9ff',
            duration: 0.25,
          });
        };

        const leave = () => {
          gsap.to(title, {
            x: 0,
            color: '#f5f5f5',
            duration: 0.25,
            ease: 'power2.out',
          });

          gsap.to(arrow, {
            x: 0,
            color: '#5c5c5c',
            duration: 0.25,
            ease: 'power2.out',
          });

          gsap.to(number, {
            color: '#5c5c5c',
            duration: 0.25,
          });
        };

        row.addEventListener('mouseenter', enter);
        row.addEventListener('mouseleave', leave);

        return () => {
          row.removeEventListener('mouseenter', enter);
          row.removeEventListener('mouseleave', leave);
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-t border-white/[0.06] px-4 py-20 sm:px-8 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel>Selected Work</SectionLabel>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 max-w-3xl">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white min-[375px]:text-4xl sm:text-5xl">
              Systems built around real problems.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-white/10 sm:mt-16">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <article className="project-row group border-b border-white/10 py-7 sm:py-8 md:py-10">
                <div className="grid gap-6 md:grid-cols-[80px_1fr_auto] md:items-start md:pl-0">
                  <div className="project-number font-mono text-sm text-white/30 md:pl-0">
                    {project.id}
                  </div>

                  <div className="md:pl-0">
                    <div className="mb-3 font-mono text-xs tracking-[0.18em] text-[#00d9ff]/70">
                      {project.category}
                    </div>

                    <h3 className="project-title text-xl font-medium tracking-tight text-white min-[375px]:text-2xl md:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/45"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="font-mono text-xs text-white/35"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-5 font-mono text-xs uppercase tracking-wider md:pl-0">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center text-white/50 transition-colors hover:text-white"
                        >
                          GitHub
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center text-white/50 transition-colors hover:text-white"
                        >
                          Live Demo
                        </a>
                      )}

                      {project.model && (
                        <a
                          href={project.model}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center text-white/50 transition-colors hover:text-white"
                        >
                          Model
                        </a>
                      )}

                      {project.space && (
                        <a
                          href={project.space}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center text-white/50 transition-colors hover:text-white"
                        >
                          HF Space
                        </a>
                      )}

                      {project.video && (
                        <a
                          href={project.video}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center text-white/50 transition-colors hover:text-white"
                        >
                          Video
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-arrow self-start font-mono text-xl text-white/20 transition-colors">
                    →
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;