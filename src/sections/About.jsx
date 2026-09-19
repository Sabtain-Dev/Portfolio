import SectionLabel from '../components/SectionLabel';

function About() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.06] px-5 py-28 sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <SectionLabel>About</SectionLabel>

          <h2 className="max-w-md text-4xl font-semibold tracking-tight sm:text-5xl">
            From intelligent models to usable products.
          </h2>
        </div>

        <div className="max-w-2xl">
          <p className="text-lg leading-8 text-white/55">
            I work across machine learning, natural language processing,
            generative AI, and full-stack development to turn technical ideas
            into practical software.
          </p>

          <p className="mt-6 text-lg leading-8 text-white/55">
            My work focuses on building systems that connect models,
            APIs, data, interfaces, and deployment into complete products.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;