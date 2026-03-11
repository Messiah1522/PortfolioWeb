const projects = [
  {
    title: "Dashboard Analytics",
    description:
      "UI per visualizzare metriche chiave, report dinamici e KPI in tempo reale.",
    tags: ["React", "Tailwind", "API"],
  },
  {
    title: "E-commerce Experience",
    description:
      "Esperienza d'acquisto fluida con ricerca rapida, filtri avanzati e checkout ottimizzato.",
    tags: ["UX", "Performance", "Stripe"],
  },
  {
    title: "Portfolio Studio",
    description:
      "Sito single page con animazioni leggere, CTA chiare e struttura mobile-first.",
    tags: ["SPA", "A11y", "Design"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Progetti</h2>
          <span className="hidden h-px flex-1 bg-white/10 sm:ml-6 sm:block" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/10"
            >
              <div>
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{project.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-200"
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
  );
}
