import SectionLabel from '../components/SectionLabel';

const projects = [
  {
    number: '01',
    title: 'RAG Chatbot',
    category: 'AI / RAG / FastAPI',
    description:
      'A retrieval-augmented generation system designed to provide grounded answers from a custom knowledge base.',
  },
  {
    number: '02',
    title: 'AI Content Detection',
    category: 'ML / Multimodal AI',
    description:
      'An AI system designed to analyze content across multiple modalities and classify generated or manipulated media.',
  },
  {
    number: '03',
    title: 'More Systems',
    category: 'ML / Full-Stack',
    description:
      'Additional experiments and production-oriented applications across machine learning and modern web technologies.',
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/[0.06] px-5 py-28 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>Selected Work</SectionLabel>

        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Systems built around real problems.
          </h2>

          <p className="max-w-sm text-sm leading-6 text-white/40">
            A selection of AI, machine learning, and full-stack projects.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group grid gap-6 py-8 transition-colors md:grid-cols-[80px_1fr_1fr] md:items-center"
            >
              <span className="font-mono text-xs text-[#00d9ff]/70">
                {project.number}
              </span>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/30">
                  {project.category}
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-white transition-colors group-hover:text-[#00d9ff]">
                  {project.title}
                </h3>
              </div>

              <p className="max-w-lg text-sm leading-6 text-white/40">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;