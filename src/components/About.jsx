const skills = [
  "React",
  "Node.js",
  "Spring Boot",
  "SQL",
  "Java",
  "PHP",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">About Me</h2>
          <span className="hidden h-px flex-1 bg-white/10 sm:ml-6 sm:block" />
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="space-y-5 text-slate-300">
            <p className="text-lg text-slate-200">
              Sono uno sviluppatore orientato al prodotto, con attenzione ai dettagli e alla
              performance. Lavoro su interfacce che comunicano fiducia, chiarezza e solidita.
            </p>
            <p>
              Mi piace collaborare con team multidisciplinari, trasformare idee in esperienze
              interattive e ottimizzare ogni parte del flusso utente, dal design al codice.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-300">FOCUS</p>
              <p className="mt-3 text-base text-slate-200">
                Design system, componenti riutilizzabili, performance e accessibilita.
              </p>
            </div>
          </div>
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Skills principali</h3>
            <ul className="grid grid-cols-2 gap-4">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-2xl border border-white/10 bg-slate-800/40 px-4 py-3 text-sm font-medium text-slate-200 shadow-glow-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
