export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-grid pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
      </div>
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-20 sm:px-6 md:grid-cols-2">
        <div className="space-y-6">
          <span className="inline-flex w-fit items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
            BENVENUTO
          </span>
          <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Sono Giuseppe Leonardo Viola, costruisco esperienze digitali moderne.
          </h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Front-End Developer con focus su React, Tailwind CSS e interfacce responsive. Creo
            applicazioni veloci, accessibili e visivamente solide.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:bg-blue-500 focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              About Me
            </a>
            <a
              href="#contatti"
              className="inline-flex items-center justify-center rounded-full border border-blue-400/60 px-6 py-3 text-sm font-semibold text-blue-200 transition-all duration-300 hover:border-blue-300 hover:text-white"
            >
              Contattami
            </a>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-sm items-center justify-center md:max-w-md">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-blue-500/30 via-blue-400/10 to-transparent blur-3xl" />
          <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[32px] border border-blue-500/30 bg-slate-900/40 shadow-glow-md md:aspect-square">
            <div className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-blue-500/30 blur-3xl" />
            <img
              src="/images/FotoProfiloUno.jpg"
              alt="Giuseppe Leonardo Viola"
              className="relative z-10 h-full w-full object-cover object-[55%_40%] mask-fade"
              loading="eager"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
