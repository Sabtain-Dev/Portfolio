//src/sections/Contact.jsx

import portfolio from '../data/portfolio.js';
import { siGithub } from 'simple-icons';

import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

function formatSocialUrl(url = '') {
  if (typeof url !== 'string' || !url.trim()) {
    return '';
  }

  return url
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/+$/, '');
}

function Contact() {
  const profile = portfolio.profile ?? {};

  const email =
    typeof profile.email === 'string' ? profile.email.trim() : '';

  const social = profile.social ?? {};

  const contactLinks = [
    {
      label: 'Email',
      icon: 'gmail',
      value: email,
      href: email ? `mailto:${email}` : '',
      external: false,
    },
    {
      label: 'GitHub',
      icon: siGithub,
      value: formatSocialUrl(social.github),
      href: social.github || '',
      external: true,
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      value: formatSocialUrl(social.linkedin),
      href: social.linkedin || '',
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

            {email && (
              <Reveal delay={0.3}>
                <div className="mt-8 sm:mt-10">
                  <Button href={`mailto:${email}`}>
                    Start a Conversation
                  </Button>
                </div>
              </Reveal>
            )}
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
                    rel={
                      link.external ? 'noopener noreferrer' : undefined
                    }
                    aria-label={
                      link.external
                        ? `${link.label}: ${link.value} (opens in a new tab)`
                        : `Email: ${link.value}`
                    }
                    className="group/link flex min-w-0 items-center justify-between gap-3 border-b border-white/[0.12] py-5 transition-colors duration-300 hover:border-[#00d9ff]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00d9ff]/70 sm:py-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.035] transition-colors duration-300 group-hover/link:border-[#00d9ff]/25 group-hover/link:bg-[#00d9ff]/[0.06]"
                      >
                        {link.icon === 'gmail' ? (
                          <svg
                            viewBox="52 42 88 66"
                            className="h-6 w-6 drop-shadow-[0_0_5px_rgba(234,67,53,0.25)]"
                            aria-hidden="true"
                          >
                            <path
                              fill="#4285f4"
                              d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"
                            />
                            <path
                              fill="#34a853"
                              d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"
                            />
                            <path
                              fill="#fbbc04"
                              d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"
                            />
                            <path
                              fill="#ea4335"
                              d="M72 74V48l24 18 24-18v26L96 92"
                            />
                            <path
                              fill="#c5221f"
                              d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"
                            />
                          </svg>
                        ) : link.icon === 'linkedin' ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 fill-[#0A66C2] drop-shadow-[0_0_5px_rgba(10,102,194,0.3)]"
                          >
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                          </svg>
                        ) : (
                          <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 fill-[#f4f4f5] drop-shadow-[0_0_5px_rgba(255,255,255,0.15)]"
                          >
                            <path
                              d={link.icon.path}
                            />
                          </svg>
                        )}
                      </span>

                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#00d9ff]/80 sm:text-[11px]">
                          {link.label}
                        </span>

                        <span className="mt-2 block break-all text-sm leading-6 text-white/60 transition-colors duration-300 group-hover/link:text-white sm:text-base">
                          {link.value}
                        </span>
                      </div>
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

            {profile.availability && (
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;