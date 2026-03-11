import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Progetti", href: "#projects" },
  { label: "Contatti", href: "#contatti" },
];

function LogoMark({ className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="GLV"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="glv-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <rect
        x="10"
        y="10"
        width="80"
        height="80"
        fill="none"
        stroke="url(#glv-logo-gradient)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <rect
        x="16"
        y="16"
        width="68"
        height="68"
        fill="none"
        stroke="url(#glv-logo-gradient)"
        strokeWidth="1"
        opacity="0.55"
        vectorEffect="non-scaling-stroke"
      />
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontSize="28"
        fontWeight="600"
        letterSpacing="2"
        fill="#f8fafc"
      >
        GLV
      </text>
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm"
      >
        Salta al contenuto principale
      </a>
      <nav
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Primary"
      >
        <a href="#home" className="flex items-center gap-3">
          <LogoMark className="h-12 w-12 text-blue-300" />
          <span className="sr-only">GLV</span>
        </a>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 shadow-glow-sm transition-all duration-300 hover:border-blue-500/40 hover:text-blue-300 focus-visible:ring-2 focus-visible:ring-blue-400/60 md:hidden"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Apri menu</span>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <ul className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="transition-all duration-300 hover:text-blue-300 focus-visible:text-blue-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div
        id="primary-navigation"
        className={`md:hidden ${open ? "block" : "hidden"}`}
      >
        <ul className="space-y-2 border-t border-white/10 bg-slate-900/95 px-4 py-4 text-sm font-medium">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block rounded-lg px-3 py-2 text-slate-200 transition-all duration-300 hover:bg-white/5 hover:text-blue-300"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
