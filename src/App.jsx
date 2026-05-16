const navItems = ['Home', 'About', 'Projects', 'Experience', 'Contact'];

const skills = [
  'Landscape Design',
  'Visual Communication',
  'Product Thinking',
  'Research',
  'Python',
  'C Programming',
  'Machine Learning Basics',
  'React Basics',
  'English Communication',
  'Presentation',
];

const projects = [
  {
    title: 'Re-Edge | Therapeutic Micro-renewal of Campus Waterfront Edge',
    type: 'Landscape Design',
    description:
      'A landscape design project focusing on campus edge renewal, waterfront ecological repair, slow-walk system linkage, and therapeutic public space creation.',
    tags: ['Landscape Design', 'Ecological Repair', 'Public Space'],
  },
  {
    title: 'Machine Learning & Robotics Simulation Research',
    type: 'AI Research Learning',
    description:
      'A research learning experience involving machine learning fundamentals, PyTorch basics, literature review, and preliminary exploration of ManiSkill and robotics simulation platforms.',
    tags: ['Machine Learning', 'PyTorch', 'Robotics Simulation'],
  },
];

const experiences = [
  {
    period: '2026 - Present',
    title: 'Research Intern | Robotics Group, Institute for AI, Tsinghua University',
    location: 'Remote',
    detail:
      'Participating in early-stage research preparation, literature review, machine learning study, and robotics simulation environment setup.',
  },
  {
    period: '2026',
    title: 'Landscape Design Project | Re-Edge',
    location: '',
    detail:
      'Completed site analysis, design strategy, master plan, vertical design, and visual presentation for a campus waterfront renewal project.',
  },
];

function Navigation() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="text-base font-semibold tracking-wide text-ink">
          Huang Ziheng
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-600 transition hover:text-slateblue"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slateblue"
        >
          Let's Talk
        </a>
      </nav>
    </header>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-sage">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-ink md:text-4xl">{title}</h2>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-700">
      <Navigation />

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-mist to-white px-5 pb-20 pt-32 md:pt-40"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                Portfolio / Resume
              </p>
              <h1 className="max-w-3xl text-5xl font-bold leading-tight text-ink md:text-7xl">
                黄梓恒
              </h1>
              <p className="mt-5 text-xl font-medium text-slateblue md:text-2xl">
                Landscape Design Student / Product & AI Learner / Research Intern
              </p>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                I connect landscape design, technology, and human-centered thinking to
                explore spatial experience, digital products, and AI-driven possibilities.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="rounded-full bg-ink px-6 py-3 text-center text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-slateblue"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-sage hover:text-slateblue"
                >
                  Contact Me
                </a>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="aspect-[4/5] rounded-[1.5rem] bg-[linear-gradient(135deg,#dfe8ea,#f8faf9_55%,#c9ddd3)] p-6">
                <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-white/70 bg-white/55 p-6 backdrop-blur">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slateblue">
                      Open to
                    </p>
                    <p className="mt-3 text-3xl font-bold leading-tight text-ink">
                      Landscape design, product thinking, AI research, and spatial experience.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-slate-600">
                    <span className="rounded-2xl bg-white/80 px-4 py-3">Landscape</span>
                    <span className="rounded-2xl bg-white/80 px-4 py-3">Product</span>
                    <span className="rounded-2xl bg-white/80 px-4 py-3">AI Basics</span>
                    <span className="rounded-2xl bg-white/80 px-4 py-3">Research</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-5 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading eyebrow="About" title="Designing across landscape, product, and AI." />
            <div className="space-y-6 text-lg leading-8 text-slate-600">
              <p>
                I am a landscape design student with interdisciplinary interests in
                product thinking, artificial intelligence, and spatial experience design.
                My work focuses on connecting design research, visual communication, and
                practical problem-solving.
              </p>
              <p>
                I am currently learning machine learning fundamentals and exploring
                robotics simulation and AI applications.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-mist px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Skills" title="A practical toolkit for student projects." />
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Projects" title="Selected work and academic practice." />
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1"
                >
                  <p className="mb-4 text-sm font-semibold text-sage">{project.type}</p>
                  <h3 className="text-2xl font-bold text-ink">{project.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slateblue"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="bg-mist px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Experience" title="Recent roles and learning moments." />
            <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-300 md:before:left-[8.5rem]">
              {experiences.map((experience) => (
                <div key={experience.title} className="relative grid gap-4 pl-12 md:grid-cols-[180px_1fr] md:pl-0">
                  <div className="absolute left-2 top-2 h-5 w-5 rounded-full border-4 border-mist bg-sage md:left-[8rem]" />
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-sage md:pt-1">
                    {experience.period}
                  </p>
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-ink">{experience.title}</h3>
                    {experience.location && (
                      <p className="mt-1 text-sm font-semibold text-slateblue">{experience.location}</p>
                    )}
                    <p className="mt-2 leading-7 text-slate-600">{experience.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-5 py-20">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink p-8 text-white shadow-soft md:p-12">
            <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-end">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-sage">
                  Contact
                </p>
                <h2 className="text-3xl font-bold md:text-4xl">Let's build something useful.</h2>
                <p className="mt-4 leading-7 text-slate-200">
                  I am open to research opportunities, design collaboration, and product or
                  AI-related learning projects.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <a className="contact-link" href="mailto:hzhstxdydsb@gmail.com">
                  Email
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-5 py-8">
        <p className="mx-auto max-w-6xl text-sm text-slate-500">
          © 2026 黄梓恒. Designed and built with React, Vite, and Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
