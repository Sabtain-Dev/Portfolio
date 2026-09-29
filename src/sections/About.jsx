//src/sections/About.jsx

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import skills from '../data/skills';
import services from '../data/services';

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.about-content',
        {
          y: 40,
        },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    },
    {
      scope: aboutRef,
    }
  );

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative border-t border-white/[0.06] px-4 py-20 sm:px-8 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* ABOUT INTRO */}
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Reveal>
              <SectionLabel>About</SectionLabel>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-5 max-w-md text-3xl font-semibold tracking-tight min-[375px]:text-4xl sm:mt-6 sm:text-5xl">
                From intelligent models to usable products.
              </h2>
            </Reveal>
          </div>

          <div className="about-content max-w-2xl">
            <Reveal delay={0.15}>
              <p className="mt-5 text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                I work across machine learning, natural language processing,
                generative AI, and full-stack development to turn technical
                ideas into practical software.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="mt-5 text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                My work focuses on building systems that connect models,
                APIs, data, interfaces, and deployment into complete products.
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <p className="mt-5 text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
                From fine-tuned speech recognition and multimodal detection
                pipelines to production-oriented RAG applications, I focus on
                turning AI capabilities into usable systems.
              </p>
            </Reveal>
          </div>
        </div>

        {/* SKILLS */}
        <div className="mt-20 sm:mt-28">
          <Reveal>
            <SectionLabel>Technical Stack</SectionLabel>
          </Reveal>

          <div className="mt-10 grid border-t border-white/10 md:grid-cols-2">
            {skills.map((skillGroup) => (
              <Reveal key={skillGroup.category}>
                <div className="border-b border-white/10 p-5 sm:p-6 md:p-8">
                  <h3 className="font-mono text-xs tracking-[0.18em] text-[#00d9ff]/70">
                    {skillGroup.category}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="border border-white/10 bg-white/[0.02] px-2.5 py-2 font-mono text-[11px] text-white/55 transition-colors hover:border-[#00d9ff]/30 hover:text-[#00d9ff] sm:px-3 sm:text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <div className="mt-28">
          <Reveal>
            <SectionLabel>What I Build</SectionLabel>
          </Reveal>

          <div className="mt-10 border-t border-white/10">
            {services.map((service) => (
              <Reveal key={service.number}>
                <article className="group border-b border-white/10 py-8 md:py-10">
                  <div className="grid gap-5 md:grid-cols-[80px_0.8fr_1.2fr] md:items-start">
                    <span className="font-mono text-sm text-white/25 transition-colors group-hover:text-[#00d9ff]">
                      {service.number}
                    </span>

                    <h3 className="text-xl font-medium tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
                      {service.title}
                    </h3>

                    <p className="max-w-xl text-sm leading-7 text-white/45 md:text-base">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* SYSTEM ACCENT */}
      <div
        className="
          pointer-events-none
          absolute bottom-0 left-1/2
          h-24 w-px
          -translate-x-1/2
          bg-gradient-to-b
          from-[#00d9ff]/20
          to-transparent
        "
      />
    </section>
  );
}

export default About;