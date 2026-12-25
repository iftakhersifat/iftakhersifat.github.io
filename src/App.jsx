import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Preloader from "./Components/Root/Preloader";
import DeveloperBackground from "./Components/Root/DeveloperBackground";
import Navbar from "./Components/Root/Navbar";
import Hero from "./Components/Hero/Hero";
import AboutMe from "./Components/AboutMe/AboutMe";
import Skills from "./Components/Skills/Skills";
import Career from "./Components/Career/Career";
import Projects from "./Components/Projects/Projects";
import Testimonials from "./Components/Testimonials/Testimonials";
import BeyondCodeModal from "./Components/BeyondCode/BeyondCodeModal";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Root/Footer";
import FloatingActions from "./Components/Root/FloatingActions";

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("dev-portfolio-theme") || "dark";
    }
    return "dark";
  });

  const [beyondOpen, setBeyondOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dev-portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!beyondOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [beyondOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="relative min-h-screen bg-base-100 text-base-content transition-colors duration-300">
      <Preloader />
      <DeveloperBackground theme={theme} />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <AboutMe />
        <Skills />
        <Career />
        <Projects />
        <Testimonials />

        {/* Editorial Code-Style Beyond Code Strip (Single-Line Responsive) */}
        <section className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <div className="group/strip relative overflow-hidden rounded-[22px] border border-emerald-500/25 bg-base-200/85 shadow-sm ring-1 ring-inset ring-black/5 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/45 hover:shadow-md hover:shadow-emerald-500/5 dark:ring-white/10 sm:rounded-[24px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/80 to-cyan-500/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-400 via-teal-500 to-cyan-500"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 blur-2xl transition-opacity duration-500 group-hover/strip:opacity-100"
            />

            <div className="relative z-10 flex flex-nowrap items-center justify-between gap-2.5 py-3 pl-4 pr-3 sm:gap-4 sm:py-4 sm:pl-7 sm:pr-6">
              <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[11px] sm:gap-3 sm:text-sm">
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 sm:px-2.5 sm:text-[10px]">
                  <Sparkles size={11} className="shrink-0" />
                  <span className="whitespace-nowrap">Beyond Code</span>
                </span>
                <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80 sm:inline-block" />
                <p className="min-w-0 truncate text-base-content/80">
                  <span className="text-emerald-600/80 dark:text-emerald-400/80">
                    //{" "}
                  </span>
                  4-3-3 &amp; messy drafts
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBeyondOpen(true)}
                className="group/btn inline-flex shrink-0 items-center gap-1 rounded-xl border border-emerald-500/40 bg-base-100/90 px-3 py-1.5 font-mono text-[10px] font-extrabold text-emerald-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-600 hover:text-white dark:text-emerald-400 sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[11px]"
              >
                <span className="hidden opacity-70 sm:inline">&gt;</span>
                <span className="whitespace-nowrap">open</span>
                <ArrowUpRight
                  size={13}
                  className="shrink-0 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer onOpenBeyondCode={() => setBeyondOpen(true)} />
      <FloatingActions />

      <BeyondCodeModal
  open={beyondOpen}
  onClose={() => setBeyondOpen(false)}
  theme={theme}
/>
    </div>
  );
}

export default App;