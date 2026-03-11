import { Mail, Linkedin, Github, Instagram } from "lucide-react";

const contacts = [
  {
    title: "Gmail",
    description: "Scrivimi per nuove collaborazioni o richieste.",
    cta: "Scrivimi",
    href: "mailto:peppeleo.viola@gmail.com",
    Icon: Mail,
  },
  {
    title: "LinkedIn",
    description: "Connettiamoci e condividiamo opportunita.",
    cta: "Connettiamoci",
    href: "https://www.linkedin.com/in/giuseppeleonardoviola",
    Icon: Linkedin,
  },
  {
    title: "GitHub",
    description: "Scopri il mio codice e i miei repository.",
    cta: "I miei repository",
    href: "https://github.com/Messiah1522",
    Icon: Github,
  },
  {
    title: "Instagram",
    description: "Segui i miei aggiornamenti e progetti in corso.",
    cta: "Seguimi",
    href: "https://www.instagram.com/leo_15.doc/",
    Icon: Instagram,
  },
];

export default function Contact() {
  return (
    <section id="contatti" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Contatti</h2>
          <span className="hidden h-px flex-1 bg-white/10 sm:ml-6 sm:block" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contacts.map(({ title, description, cta, href, Icon }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/10"
            >
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute -right-12 top-6 h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />
              </div>
              <div className="relative flex h-full flex-col">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/60 text-blue-300">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-300">{description}</p>
                <a
                  href={href}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-blue-400/60 px-4 py-2 text-xs font-semibold text-blue-200 transition-all duration-300 hover:border-blue-300 hover:text-white"
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
