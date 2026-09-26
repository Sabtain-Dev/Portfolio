//src/sections/About.jsx

import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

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
      className="border-t border-white/[0.06] px-5 py-28 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <Reveal>
            <SectionLabel>About</SectionLabel>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="max-w-md text-4xl font-semibold tracking-tight sm:text-5xl">
              From intelligent models to usable products.
            </h2>
          </Reveal>
        </div>

        <div className="about-content max-w-2xl">
          <Reveal delay={0.15}>
            <p className="text-lg leading-8 text-white/55">
              I work across machine learning, natural language processing,
              generative AI, and full-stack development to turn technical ideas
              into practical software.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="mt-6 text-lg leading-8 text-white/55">
              My work focuses on building systems that connect models,
              APIs, data, interfaces, and deployment into complete products.
            </p>
          </Reveal>
        </div>
      </div>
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