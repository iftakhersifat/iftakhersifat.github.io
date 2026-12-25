import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderKanban,
  Home,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const NAV_LINKS = [
  { href: "#home", label: "Home", icon: Home },
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Code2 },
  { href: "#career", label: "Career", icon: Briefcase },
  { href: "#projects", label: "Projects", icon: FolderKanban },
  { href: "#testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "#contact", label: "Contact", icon: Mail },
];

const Navbar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  const brandLabel = developerInfo.brandName;
  const brandSubLabel = developerInfo.brandSubLabel;
  const ctaLabel = developerInfo.hireCtaLabel;
  const availabilityLabel = developerInfo.availabilityLabel;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const scrollPos = y + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-3 sm:top-4 sm:px-6 lg:px-8">
        <div
          className={`pointer-events-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 rounded-full border px-3 transition-all duration-300 sm:gap-5 sm:px-4 ${
            scrolled
              ? "border-emerald-500/30 bg-base-100/95 shadow-xl shadow-black/15 backdrop-blur-xl"
              : "border-base-300/80 bg-base-100/85 shadow-lg shadow-black/10 backdrop-blur-lg"
          }`}
        >
          {/* Brand Logo with Editorial Light-Sweep Animation */}
          <a
            href="#home"
            className="group inline-flex shrink-0 items-center gap-2.5 pl-1 select-none"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-emerald-500/30 ring-1 ring-inset ring-white/25 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:shadow-lg group-hover:shadow-emerald-500/45">
              <span className="logo-sweep pointer-events-none absolute inset-0" />
              <Terminal
                size={18}
                className="relative transition-transform duration-300 ease-out group-hover:scale-110"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-mono text-sm font-black tracking-tight text-base-content sm:text-base">
                {brandLabel}
                <span className="inline-block text-emerald-500 transition-transform duration-300 group-hover:translate-x-0.5">
                  .
                </span>
              </span>
              {brandSubLabel && (
                <span className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-base-content/55 transition-colors duration-200 group-hover:text-emerald-500">
                  {brandSubLabel}
                </span>
              )}
            </span>
          </a>

          {/* Center Pill Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 rounded-full border border-base-300/70 bg-base-200/70 p-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-600 text-white shadow-sm shadow-emerald-500/25"
                      : "text-base-content/70 hover:bg-base-100/80 hover:text-base-content"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-base-300/80 bg-base-200/75 text-base-content transition hover:border-emerald-500/50 hover:text-emerald-500"
            >
              {theme === "dark" ? (
                <Sun
                  size={17}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              ) : (
                <Moon
                  size={17}
                  className="transition-transform duration-300 group-hover:-rotate-12"
                />
              )}
            </button>

            {/* Hire Me Button */}
            {ctaLabel && (
              <a
                href="#contact"
                className="group relative hidden shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.15em] text-white shadow-md shadow-emerald-500/30 ring-1 ring-inset ring-white/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/45 sm:inline-flex"
              >
                <span className="hire-shimmer pointer-events-none absolute inset-0" />
                <Sparkles
                  size={13}
                  className="relative transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                />
                <span className="relative">{ctaLabel}</span>
                <ArrowRight
                  size={14}
                  className="relative transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            )}

            {/* Hamburger Button (Mobile & Tablet) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${
                mobileOpen
                  ? "border-emerald-400 bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md shadow-emerald-500/30"
                  : "border-emerald-500/30 bg-base-200/85 text-base-content hover:border-emerald-500/60 hover:text-emerald-500"
              }`}
            >
              <span
                className={`transition-transform duration-300 ease-out ${
                  mobileOpen ? "rotate-90 scale-105" : "rotate-0 scale-100"
                }`}
              >
                {mobileOpen ? <X size={17} /> : <Menu size={17} />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Bottom-to-Top Slide Drawer (Mobile & Tablet) */}
      {mobileOpen && (
        <div
          className="drawer-backdrop fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="drawer-rise-up w-full max-w-2xl rounded-3xl border border-emerald-500/30 bg-base-100/95 p-4 shadow-2xl shadow-emerald-500/15 backdrop-blur-xl sm:p-5"
          >
            <div className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-base-300" />

            <nav
              aria-label="Mobile Navigation"
              className="mx-auto grid max-w-lg grid-cols-2 gap-2.5 sm:grid-cols-3"
            >
              {NAV_LINKS.map((link, idx) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    style={{ animationDelay: `${80 + idx * 35}ms` }}
                    onClick={() => setMobileOpen(false)}
                    className={`drawer-item-rise flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.14em] transition ${
                      isActive
                        ? "border-emerald-400/60 bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md shadow-emerald-500/25"
                        : "border-base-300/75 bg-base-200/75 text-base-content/75 hover:border-emerald-500/40 hover:text-emerald-500"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={isActive ? "text-white" : "text-emerald-500"}
                    />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 border-t border-base-300/60 pt-3.5">
              {availabilityLabel && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-500">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  {availabilityLabel}
                </span>
              )}
              {ctaLabel && (
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-600 px-4 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight size={12} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes logoSweep {
          0% {
            transform: translateX(-160%) rotate(28deg);
            opacity: 0;
          }
          20% {
            opacity: 0.7;
          }
          55%, 100% {
            transform: translateX(190%) rotate(28deg);
            opacity: 0;
          }
        }

        @keyframes hireShimmer {
          0% {
            transform: translateX(-140%) skewX(-20deg);
          }
          60%, 100% {
            transform: translateX(220%) skewX(-20deg);
          }
        }

        @keyframes drawerBackdropIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes drawerRiseUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 44px, 0) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes drawerItemRise {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .logo-sweep {
          width: 65%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.42),
            transparent
          );
          animation: logoSweep 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          will-change: transform, opacity;
        }

        .hire-shimmer {
          width: 55%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );
          animation: hireShimmer 3.6s ease-in-out infinite;
          will-change: transform;
        }

        .drawer-backdrop {
          animation: drawerBackdropIn 0.28s ease-out forwards;
          will-change: opacity;
        }

        .drawer-rise-up {
          animation: drawerRiseUp 0.46s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }

        .drawer-item-rise {
          opacity: 0;
          animation: drawerItemRise 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-sweep,
          .hire-shimmer,
          .drawer-backdrop,
          .drawer-rise-up,
          .drawer-item-rise {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;