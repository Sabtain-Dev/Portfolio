//src/sections/Contact.jsx

import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

const contactLinks = [
  {
    label: 'Email',
    value: 'msabtainkhan131@gmail.com',
    href: 'mailto:msabtainkhan131@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/Sabtain-Dev',
    href: 'https://github.com/Sabtain-Dev',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/msabtainkhan',
    href: 'https://www.linkedin.com/in/msabtainkhan/',
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] px-4 py-20 sm:px-8 sm:py-28 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-12 sm:gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          <div>
            <Reveal delay={0.1}>
              <h2 className="max-w-5xl text-[2.75rem] font-semibold leading-[0.95] tracking-tight min-[375px]:text-5xl sm:text-6xl lg:text-8xl">
                Have a system
                <span className="block text-[#00d9ff]">
                  worth building?
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/45 sm:mt-8 sm:text-lg sm:leading-8">
                I'm open to conversations around AI engineering, machine
                learning, intelligent applications, and full-stack systems.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9">
                <Button href="mailto:msabtainkhan131@gmail.com">
                  Start a Conversation
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-2">
            <Reveal delay={0.35}>
              <div className="border-t border-white/10">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      link.href.startsWith('mailto:')
                        ? undefined
                        : 'noreferrer'
                    }
                    className="group flex items-center justify-between border-b border-white/10 py-5"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#00d9ff]/60">
                        {link.label}
                      </span>

                      <span className="mt-2 block text-sm text-white/45 transition-colors duration-200 group-hover:text-white">
                        {link.value}
                      </span>
                    </div>

                    <span className="font-mono text-lg text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#00d9ff]">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.4}>
          <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/25 sm:flex-row sm:items-center sm:justify-between sm:mt-24">
            <span>AI Engineer & Full-Stack Developer</span>
            <span>Available for selected projects</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;