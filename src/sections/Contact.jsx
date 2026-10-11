//src/sections/Contact.jsx


import portfolio from '../data/portfolio';

import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

function formatSocialUrl(url = '') {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function Contact() {
  const { profile } = portfolio;

  const contactLinks = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      label: 'GitHub',
      value: formatSocialUrl(profile.social.github),
      href: profile.social.github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: formatSocialUrl(profile.social.linkedin),
      href: profile.social.linkedin,
      external: true,
    },
  ].filter((link) => link.value && link.href);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.08] px-4 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#00d9ff]/[0.05] blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        <div className="mt-8 grid min-w-0 gap-12 sm:mt-10 sm:gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          {/* Main contact message */}
          <div className="min-w-0">
            <Reveal delay={0.1}>
              <h2
                id="contact-heading"
                className="max-w-5xl break-words text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.045em] min-[375px]:text-5xl sm:text-6xl lg:text-8xl"
              >
                Have a system
                <span className="mt-1 block text-[#00d9ff]">
                  worth building?
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/60 sm:mt-8 sm:text-lg sm:leading-8">
                I'm open to conversations around AI engineering, machine
                learning, intelligent applications, and full-stack systems.
                If you have an interesting problem to solve, let's connect.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 sm:mt-10">
                <Button href={`mailto:${profile.email}`}>
                  Start a Conversation
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Contact methods */}
          <div className="min-w-0 lg:pt-2">
            <Reveal delay={0.25}>
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                  Connect Directly
                </h3>

                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-white/[0.12]"
                />
              </div>
            </Reveal>

            <div className="border-t border-white/[0.12]">
              {contactLinks.map((link, index) => (
                <Reveal key={link.label} delay={0.3 + index * 0.08}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={
                      link.external
                        ? `${link.label}: ${link.value} (opens in a new tab)`
                        : `Email: ${link.value}`
                    }
                    className="group/link flex min-w-0 items-center justify-between gap-3 border-b border-white/[0.12] py-5 transition-colors duration-300 hover:border-[#00d9ff]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00d9ff]/70 sm:py-6"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#00d9ff]/80 sm:text-[11px]">
                        {link.label}
                      </span>

                      <span className="mt-2 block break-all text-sm leading-6 text-white/60 transition-colors duration-300 group-hover/link:text-white sm:text-base">
                        {link.value}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-white/35 transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:text-[#00d9ff] group-focus-visible/link:text-[#00d9ff]"
                    >
                      ↗
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.5}>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00d9ff] shadow-[0_0_10px_rgba(0,217,255,0.7)]"
                />

                <div>
                  <p className="text-sm font-medium text-white/80">
                    Open to opportunities
                  </p>

                  <p className="mt-1 text-sm leading-6 text-white/50">
                    {profile.availability}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Footer */}
        <Reveal delay={0.4}>
          <footer className="mt-16 flex flex-col gap-4 border-t border-white/[0.12] pt-6 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-white/40 sm:mt-24 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span>{profile.role}</span>

            <span className="text-[#00d9ff]/75">
              {profile.location}
            </span>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;