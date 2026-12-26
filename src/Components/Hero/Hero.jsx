import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Facebook,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const resolveAssetPath = (src) => {
  if (!src || typeof src !== "string") return "";
  if (/^(https?:\/\/|data:|blob:)/i.test(src)) return src;
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${src.replace(/^\/+/, "")}`;
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const pauseTimerRef = useRef(null);

  const roles = useMemo(
    () => (Array.isArray(developerInfo?.roles) ? developerInfo.roles : []),
    []
  );

  const socialLinks = useMemo(() => {
    const email = developerInfo?.email?.trim();
    return [
      developerInfo?.github && {
        key: "github",
        label: "GitHub",
        href: developerInfo.github,
        icon: Github,
        external: true,
      },
      developerInfo?.linkedin && {
        key: "linkedin",
        label: "LinkedIn",
        href: developerInfo.linkedin,
        icon: Linkedin,
        external: true,
      },
      developerInfo?.facebook && {
        key: "facebook",
        label: "Facebook",
        href: developerInfo.facebook,
        icon: Facebook,
        external: true,
      },
      email && {
        key: "email",
        label: "Email",
        href: email.startsWith("mailto:") ? email : `mailto:${email}`,
        icon: Mail,
        external: false,
      },
    ].filter(Boolean);
  }, []);

  const photoSrc = useMemo(() => resolveAssetPath(developerInfo?.avatar), []);

  const heroDescription = developerInfo?.shortBio || "";
  const focusText = developerInfo?.focus || developerInfo?.stackSummary || "";

  useEffect(() => {
    setImgFailed(false);
  }, [photoSrc]);

  useEffect(() => {
    if (!roles.length) return undefined;
    const currentRole = roles[roleIndex % roles.length];
    const speed = deleting ? 42 : 76;

    const timer = setTimeout(() => {
      if (!deleting && displayed.length < currentRole.length) {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === currentRole.length) {
        pauseTimerRef.current = setTimeout(() => setDeleting(true), 1250);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, speed);

    return () => {
      clearTimeout(timer);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, [displayed, deleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-28 flex-col justify-center overflow-x-clip px-4 pb-8 pt-28 sm:min-h-[82vh] sm:px-6 sm:pt-32 lg:min-h-0 lg:justify-start lg:px-8 lg:pb-12 lg:pt-28"
    >
      {/* Subtle Dot Matrix */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
      />

      {/* Soft Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-500/14 via-teal-400/8 to-transparent blur-3xl sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-gradient-to-tl from-cyan-500/14 via-emerald-400/8 to-transparent blur-3xl sm:h-80 sm:w-80"
      />

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="order-2 min-w-0 text-center lg:order-1 lg:col-span-7 lg:text-left">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-base-content/65 sm:text-xs lg:justify-start">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Welcome to my portfolio</span>
            {focusText && (
              <>
                <span className="text-base-content/30">/</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  {focusText}
                </span>
              </>
            )}
          </div>

          <p className="mt-3 text-xl font-bold tracking-tight text-base-content/95 sm:mt-4 sm:text-2xl">
            Hi, I&apos;m{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text font-extrabold text-transparent">
                {developerInfo?.name}
              </span>
              <span
                aria-hidden="true"
                className="hero-name-underline pointer-events-none absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500/85"
              />
            </span>
          </p>

          {/* Single-Line Fluid Role Typewriter */}
          <h1 className="mt-2.5 flex min-h-[2.75rem] max-w-full items-center justify-center whitespace-nowrap font-mono text-[clamp(0.88rem,3.65vw,1.65rem)] font-black leading-none tracking-tight text-base-content sm:mt-3 sm:min-h-[3.5rem] sm:text-[clamp(1.45rem,3.1vw,2.2rem)] lg:justify-start xl:text-[2.45rem]">
            <span className="mr-1.5 shrink-0 text-emerald-500">&gt;_</span>
            <span>{displayed}</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-[1.05em] w-[2.5px] shrink-0 animate-pulse rounded-full bg-cyan-400 sm:w-[3px]"
            />
          </h1>

          {heroDescription && (
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-base-content/75 sm:mt-3.5 sm:text-base lg:mx-0">
              {heroDescription}
            </p>
          )}

          {/* 2 Primary CTA Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-6 sm:gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-5 py-3 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/25 ring-1 ring-inset ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">View Projects</span>
              <ArrowRight
                size={15}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-base-200/80 px-5 py-3 font-mono text-xs font-extrabold uppercase tracking-wider text-base-content/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/55 hover:bg-emerald-500/10 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-6"
            >
              <span>Hire Me</span>
            </a>
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6 lg:justify-start">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/75 bg-base-200/80 text-base-content/75 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-emerald-500/15"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side: Clean Shape-Morphing Portrait */}
        <div className="order-1 mt-2 flex justify-center sm:mt-0 lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="group relative w-44 sm:w-64 md:w-72 lg:w-[350px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-[44%] bg-gradient-to-tr from-emerald-500/20 via-teal-400/10 to-cyan-500/20 opacity-80 blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 sm:-inset-3"
            />

            <div
              aria-hidden="true"
              className="hero-orbit-ring pointer-events-none absolute -inset-1.5 rounded-[42%] border border-dashed border-emerald-500/30 transition-transform duration-700 group-hover:rotate-6 sm:-inset-2"
            />

            <div className="hero-photo-frame relative aspect-square w-full overflow-hidden border border-emerald-500/35 bg-gradient-to-br from-emerald-500/12 via-base-300/45 to-cyan-500/12 shadow-2xl shadow-emerald-500/15 ring-1 ring-inset ring-white/15 transition-all duration-500 group-hover:border-cyan-400/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/85 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
              />

              {photoSrc && !imgFailed ? (
                <img
                  src={photoSrc}
                  alt={developerInfo?.name || "Developer portrait"}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md">
                    <Code2 size={30} />
                  </span>
                  <p className="font-mono text-xs font-bold text-base-content/80">
                    {developerInfo?.avatar}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Premium Scroll Pill Button */}
      <div className="relative z-10 mt-6 flex justify-center sm:mt-8">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-3 rounded-full border border-emerald-500/25 bg-base-200/75 px-4 py-2 text-base-content/80 shadow-xs backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span className="relative flex h-6 w-3.5 justify-center rounded-full border border-emerald-500/40 pt-1">
            <span className="scroll-wheel-dot h-1.5 w-1 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
          </span>
          <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.22em]">
            Scroll
          </span>
          <ArrowDown
            size={13}
            className="text-emerald-500 transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </a>
      </div>

      <style>{`
        .hero-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 18px 18px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: radial-gradient(ellipse 75% 65% at 50% 45%, rgba(0, 0, 0, 0.85), transparent 100%);
        }

        @keyframes heroUnderlineDraw {
          0% {
            transform: scaleX(0);
            transform-origin: left;
            opacity: 0.3;
          }
          100% {
            transform: scaleX(1);
            transform-origin: left;
            opacity: 1;
          }
        }

        @keyframes scrollWheelDot {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          75% {
            transform: translateY(7px);
            opacity: 0.15;
          }
          100% {
            transform: translateY(0);
            opacity: 0;
          }
        }

        .hero-name-underline {
          animation: heroUnderlineDraw 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .scroll-wheel-dot {
          animation: scrollWheelDot 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        .hero-photo-frame {
          border-radius: 36% 64% 58% 42% / 44% 38% 62% 56%;
          transition: border-radius 600ms cubic-bezier(0.22, 1, 0.36, 1),
                      transform 500ms cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 350ms ease,
                      border-color 350ms ease;
        }

        .hero-orbit-ring {
          border-radius: 38% 62% 55% 45% / 42% 40% 60% 58%;
        }

        .group:hover .hero-photo-frame {
          border-radius: 28px;
        }

        .group:hover .hero-orbit-ring {
          border-radius: 32px;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-name-underline,
          .scroll-wheel-dot,
          .hero-photo-frame,
          .hero-orbit-ring {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;