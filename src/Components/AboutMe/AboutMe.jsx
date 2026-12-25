import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Download,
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

const AboutMe = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const aboutImageSrc = useMemo(
    () => resolveAssetPath(developerInfo.aboutImage),
    []
  );

  const cvHref = useMemo(() => resolveAssetPath(developerInfo.cvUrl), []);

  useEffect(() => {
    setImgFailed(false);
  }, [aboutImageSrc]);

  const email = developerInfo.email?.trim();
  const stats = developerInfo.stats;
  const featuredStat = stats?.[0];

  const socialLinks = [
    developerInfo.facebook && {
      key: "facebook",
      label: "Facebook",
      href: developerInfo.facebook,
      icon: Facebook,
      external: true,
    },
    developerInfo.github && {
      key: "github",
      label: "GitHub",
      href: developerInfo.github,
      icon: Github,
      external: true,
    },
    developerInfo.linkedin && {
      key: "linkedin",
      label: "LinkedIn",
      href: developerInfo.linkedin,
      icon: Linkedin,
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

  return (
    <section
      id="about"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Editorial Outer Card */}
      <div className="relative z-10 overflow-hidden rounded-[28px] border border-emerald-500/20 bg-base-200/85 p-4 shadow-2xl shadow-black/15 ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:p-7 lg:p-9">
        {/* Top Accent Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/80 to-cyan-500/75"
        />

        <div className="relative grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bounded Portrait Frame + 3-Column Stats Strip */}
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            <div className="group relative h-[320px] w-full shrink-0 overflow-hidden rounded-[22px] border border-emerald-500/25 bg-base-300/60 p-1 shadow-xl shadow-black/15 sm:h-[400px] lg:h-[430px]">
              <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                {aboutImageSrc && !imgFailed ? (
                  <img
                    src={aboutImageSrc}
                    alt={developerInfo.name}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md">
                      <Code2 size={30} />
                    </span>
                    <p className="max-w-full truncate font-mono text-xs font-bold text-base-content/75">
                      {developerInfo.name}
                    </p>
                  </div>
                )}

                {/* Bottom Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />

                {/* Bottom Location Pill */}
                {developerInfo.location && (
                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                      <span>{developerInfo.location}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Clean 3-Column Stats Strip */}
            {stats?.length > 0 && (
              <div className="grid grid-cols-3 gap-2.5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group/stat rounded-2xl border border-emerald-500/20 bg-base-100/80 px-2 py-3 text-center shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:bg-base-100"
                  >
                    <p className="font-mono text-lg font-black tracking-tight text-emerald-500 transition-transform duration-300 group-hover/stat:scale-105 sm:text-xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-base-content/65 sm:text-[10px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Bio Column */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7 lg:py-2">
            {/* Top Badge + Featured Stat */}
            <div className="flex flex-wrap items-center gap-3">
              {developerInfo.aboutBadge && (
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-3.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-sm shadow-emerald-500/25">
                  {developerInfo.aboutBadge}
                </span>
              )}
              {featuredStat && (
                <span className="rounded-full border border-emerald-500/20 bg-base-100/70 px-3 py-1 font-mono text-[11px] font-semibold text-base-content/75">
                  {featuredStat.value} {featuredStat.label}
                </span>
              )}
            </div>

            {/* Lead Bio */}
            {developerInfo.aboutLead && (
              <h2 className="mt-4 font-mono text-lg font-extrabold leading-snug tracking-tight text-base-content sm:text-[1.25rem] lg:text-[1.35rem]">
                {developerInfo.aboutLead}
              </h2>
            )}

            {/* Body Paragraphs */}
            {developerInfo.aboutParagraphs?.length > 0 && (
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-base-content/75 sm:text-[15px]">
                {developerInfo.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}

            {/* Accent-Bar Goal Quote */}
            {developerInfo.aboutGoal && (
              <blockquote className="mt-5 rounded-r-2xl border-l-[3px] border-emerald-500 bg-base-100/55 py-2.5 pl-4 pr-3 font-mono text-xs font-semibold leading-relaxed text-base-content/90 sm:text-sm">
                {developerInfo.aboutGoal}
              </blockquote>
            )}

            {/* Follow Social Row */}
            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {developerInfo.aboutFollowLabel && (
                  <span className="mr-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.22em] text-base-content/55">
                    {developerInfo.aboutFollowLabel}
                  </span>
                )}
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-base-300/80 bg-base-100/75 text-base-content/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            )}

            {/* CTA Buttons: Side-by-side on Mobile & Tablet */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-3.5 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-white shadow-md shadow-emerald-500/25 ring-1 ring-inset ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/35 sm:w-auto sm:gap-2 sm:px-6 sm:text-xs"
              >
                <span className="whitespace-nowrap">
                  {developerInfo.aboutCtaLabel}
                </span>
                <ArrowUpRight
                  size={14}
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[15px] sm:w-[15px]"
                />
              </a>

              <a
                href={cvHref}
                download
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-base-100/85 px-3.5 py-3 font-mono text-[11px] font-black uppercase tracking-wider text-base-content transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/55 hover:bg-emerald-500/10 hover:text-emerald-400 sm:w-auto sm:gap-2 sm:px-6 sm:text-xs"
              >
                <Download
                  size={14}
                  className="shrink-0 text-emerald-500 transition-transform duration-300 group-hover:translate-y-0.5 sm:h-[15px] sm:w-[15px]"
                />
                <span className="whitespace-nowrap">
                  {developerInfo.aboutSecondaryCtaLabel}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;