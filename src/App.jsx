import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      <main id="main" className="pt-16">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto w-full max-w-6xl px-4 text-center text-sm text-slate-400 sm:px-6">
          Portfolio personale di Giuseppe Leonardo Viola
        </div>
      </footer>
    </div>
  );
}
