import React from "react";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#career", label: "Career" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  const brandLabel = developerInfo.brandName;
  const brandSubLabel = developerInfo.brandSubLabel;
  const availabilityLabel = developerInfo.availabilityLabel;
  const email = developerInfo.email?.trim();

  const socials = [
    developerInfo.github && {
      href: developerInfo.github,
      label: "GitHub",
      icon: Github,
      external: true,
    },
    developerInfo.linkedin && {
      href: developerInfo.linkedin,
      label: "LinkedIn",
      icon: Linkedin,
      external: true,
    },
    developerInfo.facebook && {
      href: developerInfo.facebook,
      label: "Facebook",
      icon: Facebook,
      external: true,
    },
    email && {
      href: email.startsWith("mailto:") ? email : `mailto:${email}`,
      label: "Email",
      icon: Mail,
      external: false,
    },
  ].filter(Boolean);

  return (
    <footer className="relative z-10 mt-10 overflow-x-clip border-t border-emerald-500/20 bg-base-200/85 backdrop-blur-xl">
      {/* Top Emerald-to-Cyan Shimmer Line */}
      <div
        aria-hidden="true"
        className="footer-shimmer pointer-events-none absolute inset-x-0 top-0 h-[2px]"
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-base-100/75 p-5 shadow-xl shadow-black/5 ring-1 ring-inset ring-emerald-500/10 sm:p-7">
          {/* Subtle Ambient Corner Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Brand + Status + Location */}
            <div className="flex min-w-0 flex-col items-center text-center md:items-start md:text-left lg:col-span-4">
              <a
                href="#home"
                className="group inline-flex items-center gap-2.5 select-none"
              >
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-emerald-500/30 ring-1 ring-inset ring-white/25 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:shadow-lg group-hover:shadow-emerald-500/45">
                  <span className="footer-logo-sweep pointer-events-none absolute inset-0" />
                  <Terminal
                    size={19}
                    className="relative transition-transform duration-300 ease-out group-hover:scale-110"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-mono text-base font-black tracking-tight text-base-content sm:text-lg">
                    {brandLabel}
                    <span className="inline-block text-emerald-500 transition-transform duration-300 group-hover:translate-x-0.5">
                      .
                    </span>
                  </span>
                  {brandSubLabel && (
                    <span className="mt-1 font-mono text-[9px] font-extrabold uppercase tracking-[0.22em] text-base-content/55 transition-colors duration-200 group-hover:text-emerald-500">
                      {brandSubLabel}
                    </span>
                  )}
                </span>
              </a>

              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs text-base-content/65 md:justify-start">
                {availabilityLabel && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-emerald-500">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    {availabilityLabel}
                  </span>
                )}
                {developerInfo.location && (
                  <span className="inline-flex items-center gap-1 font-medium">
                    <MapPin size={12} className="shrink-0 text-emerald-500" />
                    <span>{developerInfo.location}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Socials + Direct Email */}
            <div className="flex min-w-0 flex-col items-center gap-3 md:items-end lg:order-3 lg:col-span-3">
              {socials.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {socials.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noreferrer" : undefined}
                        aria-label={item.label}
                        title={item.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-base-300/80 bg-base-200/80 text-base-content/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/55 hover:bg-gradient-to-br hover:from-emerald-500 hover:to-cyan-600 hover:text-white hover:shadow-md hover:shadow-emerald-500/25"
                      >
                        <Icon size={17} />
                      </a>
                    );
                  })}
                </div>
              )}

              {email && (
                <a
                  href={email.startsWith("mailto:") ? email : `mailto:${email}`}
                  className="group inline-flex max-w-full items-center gap-1 font-mono text-[11px] font-semibold text-base-content/70 transition hover:text-emerald-500"
                >
                  <span className="truncate">{email}</span>
                  <ArrowUpRight
                    size={13}
                    className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>

            {/* Navigation Shortcuts */}
            <nav
              aria-label="Footer Navigation"
              className="grid min-w-0 grid-cols-2 gap-1.5 rounded-2xl border border-base-300/70 bg-base-200/70 p-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center md:col-span-2 lg:order-2 lg:col-span-5 lg:rounded-full lg:px-3 lg:py-1.5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-center whitespace-nowrap rounded-xl px-3 py-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-base-content/75 transition-all duration-200 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-600 hover:text-white hover:shadow-sm hover:shadow-emerald-500/20 sm:rounded-full sm:py-1.5"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-xs text-base-content/60">
          © {new Date().getFullYear()} {developerInfo.name} ·{" "}
          <span className="text-emerald-500">{developerInfo.role}</span>
        </p>
      </div>

      <style>{`
        @keyframes footerLogoSweep {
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

        @keyframes footerShimmerSweep {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .footer-logo-sweep {
          width: 65%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.42),
            transparent
          );
          animation: footerLogoSweep 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        .footer-shimmer {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(16, 185, 129, 0.85) 35%,
            rgba(204, 251, 241, 0.9) 50%,
            rgba(6, 182, 212, 0.85) 65%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: footerShimmerSweep 5.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-logo-sweep,
          .footer-shimmer {
            animation: none;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;