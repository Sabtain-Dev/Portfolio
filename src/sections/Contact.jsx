//src/sections/Contact.jsx

import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] px-5 py-28 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        <div className="max-w-4xl">
          <Reveal delay={0.1}>
            <h2 className="text-5xl font-semibold leading-none tracking-tight sm:text-6xl lg:text-8xl">
              Have a system
              <span className="block text-[#00d9ff]">
                worth building?
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/45">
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
      </div>
    </section>
  );
}

export default Contact;