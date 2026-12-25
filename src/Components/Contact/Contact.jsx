import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  RotateCw,
  ShieldCheck,
} from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const resolveAssetPath = (src) => {
  if (!src || typeof src !== "string") return "";
  const trimmed = src.trim();
  if (!trimmed) return "";
  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) return trimmed;
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalizedPath = trimmed
    .replace(/^(\.\/|\/)+/, "")
    .replace(/^public\//i, "");
  return `${normalizedBase}${normalizedPath}`;
};

const formatChattogramTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "UTC+6";
  }
};

const PROOF_POINTS = [
  {
    id: "code",
    tag: "01",
    title: "Clean & Easy-to-Maintain Code",
    detail:
      "I write organized components and APIs that another developer can read, update, and scale without guesswork.",
  },
  {
    id: "quality",
    tag: "02",
    title: "Careful Testing Before Delivery",
    detail:
      "I check edge cases, mobile layouts, and model outputs properly so things do not break after launch.",
  },
  {
    id: "team",
    tag: "03",
    title: "Honest & Steady Communication",
    detail:
      "Clear progress updates, proper setup notes, and dependable UTC+6 overlap for remote or office teams.",
  },
];

const HIGHLIGHTS = ["Fast Reply", "Clean Repo", "Team Ready"];

const Contact = () => {
  const [flipped, setFlipped] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");
  const [activeProofId, setActiveProofId] = useState(PROOF_POINTS[0].id);
  const [toast, setToast] = useState(null);
  const [frontImgFailed, setFrontImgFailed] = useState(false);
  const [backImgFailed, setBackImgFailed] = useState(false);
  const [ctgTime, setCtgTime] = useState(() => formatChattogramTime());

  const showToast = (message, tone = "success") => {
    setToast({ message, tone });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!flipped) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setFlipped(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flipped]);

  const frontRawImage =
    developerInfo.contactImage || developerInfo.aboutImage || "";
  const backRawImage = developerInfo.contactBackImage || frontRawImage;

  const frontImageSrc = useMemo(
    () => resolveAssetPath(frontRawImage),
    [frontRawImage]
  );
  const backImageSrc = useMemo(
    () => resolveAssetPath(backRawImage),
    [backRawImage]
  );

  useEffect(() => {
    setFrontImgFailed(false);
  }, [frontImageSrc]);

  useEffect(() => {
    setBackImgFailed(false);
  }, [backImageSrc]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCtgTime(formatChattogramTime());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const email = developerInfo.email?.trim() || "";
  const location = developerInfo.location?.trim() || "";
  const displayName = developerInfo.name?.trim() || "Developer";
  const whatsappNumber = (developerInfo.whatsappNumber || "").replace(
    /[^\d]/g,
    ""
  );
  const whatsappMessage =
    developerInfo.whatsappMessage ||
    "Hi! I visited your portfolio and would like to connect.";

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : "";

  const githubUrl =
    developerInfo.github || developerInfo.socialLinks?.github || "";
  const linkedinUrl =
    developerInfo.linkedin || developerInfo.socialLinks?.linkedin || "";
  const resumeUrl = resolveAssetPath(
    developerInfo.resumeUrl || developerInfo.resume || ""
  );

  const quickSocials = [
    githubUrl && { label: "GitHub", href: githubUrl, icon: Github },
    linkedinUrl && { label: "LinkedIn", href: linkedinUrl, icon: Linkedin },
    resumeUrl && { label: "Resume", href: resumeUrl, icon: FileText },
  ].filter(Boolean);

  const activeProof =
    PROOF_POINTS.find((p) => p.id === activeProofId) || PROOF_POINTS[0];

  const handleCopy = async (key, value, label) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copied`);
      setTimeout(() => setCopiedKey(""), 1800);
    } catch {
      showToast("Could not copy", "error");
    }
  };

  const renderSocialStrip = () =>
    quickSocials.length > 0 && (
      <div className="flex flex-wrap items-center gap-2">
        {quickSocials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            onClick={() => {
              if (label === "Resume") showToast("Opening resume...");
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-base-300/80 bg-base-100/85 px-3 font-mono text-[10px] font-bold uppercase tracking-wider text-base-content/80 transition hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-500 dark:border-emerald-500/20"
          >
            <Icon size={13} />
            <span className="hidden sm:inline">{label}</span>
          </a>
        ))}
      </div>
    );

  return (
    <section
      id="contact"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="relative z-10 overflow-hidden rounded-[30px] border border-emerald-500/25 bg-base-200/85 p-4 shadow-2xl shadow-black/15 ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:p-7 lg:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/90 to-cyan-500/80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-500/12 via-teal-500/8 to-cyan-500/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-500/10 to-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="contact-dot-grid pointer-events-none absolute inset-0 opacity-40 dark:opacity-30"
        />

        <div className="hinge-perspective relative z-10">
          <div className="hinge-stack">
            {/* FRONT PAGE */}
            <div
              className={`hinge-page hinge-page-front grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10 ${
                flipped ? "is-folded-out" : "is-active"
              }`}
            >
              <div className="flex flex-col lg:col-span-5">
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-emerald-500/30 bg-base-300/60 p-1.5 shadow-xl shadow-black/15 lg:aspect-auto lg:h-full lg:min-h-[430px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[19px]">
                    {frontImageSrc && !frontImgFailed ? (
                      <img
                        src={frontImageSrc}
                        alt={displayName}
                        loading="lazy"
                        onError={() => setFrontImgFailed(true)}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md">
                          <Code2 size={30} />
                        </span>
                        <p className="font-mono text-xs font-bold text-base-content/75">
                          {displayName}
                        </p>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                    />

                    <div className="absolute bottom-3.5 left-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] font-bold tracking-wide text-white backdrop-blur-md">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        <span>Always Ready</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between lg:col-span-7 lg:py-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-3.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-sm shadow-emerald-500/25">
                      <Mail size={11} />
                      <span>&gt;_ contact</span>
                    </span>

                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-base-100/80 px-3 py-1 font-mono text-[11px] font-semibold text-base-content/80">
                      <Globe size={12} className="text-emerald-500" />
                      <span>Ctg · {ctgTime}</span>
                    </div>
                  </div>

                  <h2 className="mt-4 font-mono text-xl font-extrabold leading-snug tracking-tight text-base-content sm:text-3xl">
                    <span className="bg-gradient-to-r from-base-content via-base-content to-emerald-500 bg-clip-text text-transparent">
                      Let&apos;s Work Together
                    </span>
                  </h2>

                  <p className="mt-1.5 font-mono text-xs text-base-content/65 sm:text-sm">
                    // bring the problem, i'll bring the build
                  </p>

                  <div className="mt-6 space-y-3.5">
                    {email && (
                      <div className="group/row flex items-center justify-between gap-2 rounded-2xl border border-base-300/80 bg-base-100/85 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md hover:shadow-emerald-500/10 dark:border-emerald-500/20 sm:p-4">
                        <a
                          href={`mailto:${email}`}
                          className="flex min-w-0 flex-1 items-center gap-3.5"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500">
                            <Mail size={18} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-base-content/55">
                              Email
                            </p>
                            <p className="truncate font-mono text-xs font-bold text-base-content group-hover/row:text-emerald-500 sm:text-sm">
                              {email}
                            </p>
                          </div>
                        </a>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleCopy("email", email, "Email")}
                            aria-label="Copy email address"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-base-300/70 bg-base-200/70 text-base-content/70 transition hover:border-emerald-500/45 hover:text-emerald-500"
                          >
                            {copiedKey === "email" ? (
                              <Check size={14} className="text-emerald-500" />
                            ) : (
                              <Copy size={14} />
                            )}
                          </button>
                          <a
                            href={`mailto:${email}`}
                            aria-label="Send email"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500 transition hover:bg-emerald-500 hover:text-white"
                          >
                            <ArrowUpRight size={15} />
                          </a>
                        </div>
                      </div>
                    )}

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/row flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/10 p-3.5 text-emerald-600 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:via-teal-500 hover:to-cyan-600 hover:text-white hover:shadow-lg hover:shadow-emerald-500/20 dark:text-emerald-400 sm:p-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 transition-colors group-hover/row:bg-white/20">
                            <MessageCircle size={18} />
                          </div>
                          <div>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                              WhatsApp · Quick Chat
                            </p>
                            <p className="font-mono text-xs font-extrabold uppercase tracking-wider sm:text-sm">
                              Message on WhatsApp
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight size={17} className="shrink-0" />
                      </a>
                    )}

                    {location && (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-base-300/80 bg-base-100/85 p-3.5 dark:border-emerald-500/20 sm:p-4">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-500">
                            <MapPin size={18} />
                          </div>
                          <div>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-base-content/55">
                              Location
                            </p>
                            <p className="font-mono text-xs font-bold text-base-content sm:text-sm">
                              {location}
                            </p>
                          </div>
                        </div>
                        <span className="hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sm:inline-flex">
                          Remote &amp; On-site
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-base-300/60 pt-4 dark:border-emerald-500/15">
                  {renderSocialStrip()}

                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    className="group/pill ml-auto inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-base-100/90 py-1.5 pl-4 pr-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-base-content shadow-md shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/70"
                  >
                    <span>Why Hire Me</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white transition-transform duration-500 group-hover/pill:rotate-180">
                      <RotateCw size={13} />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* BACK PAGE: Why Hire Me */}
            <div
              className={`hinge-page hinge-page-back grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10 ${
                flipped ? "is-active" : "is-folded-out"
              }`}
            >
              <div className="flex flex-col lg:col-span-5">
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-emerald-500/30 bg-base-300/60 p-1.5 shadow-xl shadow-black/15 lg:aspect-auto lg:h-full lg:min-h-[430px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[19px]">
                    {backImageSrc && !backImgFailed ? (
                      <img
                        src={backImageSrc}
                        alt={`${displayName} profile view`}
                        loading="lazy"
                        onError={() => setBackImgFailed(true)}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-md">
                          <Code2 size={30} />
                        </span>
                        <p className="font-mono text-xs font-bold text-base-content/75">
                          {displayName}
                        </p>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                    />

                    <div className="absolute bottom-3.5 left-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] font-bold tracking-wide text-white backdrop-blur-md">
                        <ShieldCheck size={11} className="text-emerald-400" />
                        <span>Hire Ready</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between lg:col-span-7 lg:py-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-3.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-sm shadow-emerald-500/25">
                      <CheckCircle2 size={11} />
                      <span>&gt;_ why.hire</span>
                    </span>

                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-base-100/80 px-3 py-1 font-mono text-[11px] font-semibold text-base-content/80">
                      <Globe size={12} className="text-emerald-500" />
                      <span>Ctg · {ctgTime}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <h3 className="font-mono text-xl font-extrabold tracking-tight text-base-content sm:text-2xl">
                        Why Choose Me
                      </h3>
                      <p className="mt-1 font-mono text-xs text-base-content/65">
                        // good taste, real speed &amp; zero drama
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {HIGHLIGHTS.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {PROOF_POINTS.map((point) => {
                      const active = point.id === activeProof.id;
                      return (
                        <button
                          key={point.id}
                          type="button"
                          onClick={() => setActiveProofId(point.id)}
                          className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
                            active
                              ? "border-emerald-500/70 bg-base-100/95 ring-1 ring-inset ring-emerald-500/25 shadow-md shadow-emerald-500/10"
                              : "border-base-300/80 bg-base-100/75 hover:border-emerald-500/35 dark:border-emerald-500/15"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="flex items-center gap-2 font-mono text-xs font-extrabold text-base-content sm:text-sm">
                              <span className="rounded-md bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 px-1.5 py-0.5 text-[10px] text-emerald-600 dark:text-emerald-300">
                                {point.tag}
                              </span>
                              <span>{point.title}</span>
                            </p>
                            <span
                              className={`h-2 w-2 rounded-full transition ${
                                active
                                  ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                                  : "bg-base-300"
                              }`}
                            />
                          </div>
                          <p className="mt-1.5 font-mono text-xs leading-relaxed text-base-content/70">
                            {point.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-base-300/60 pt-4 dark:border-emerald-500/15">
                  {renderSocialStrip()}

                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="group/pill ml-auto inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-base-100/90 py-1.5 pl-4 pr-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-base-content shadow-md shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/70"
                  >
                    <span>Front Side</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white transition-transform duration-500 group-hover/pill:-rotate-180">
                      <RotateCw size={13} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="contact-toast-enter fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-emerald-500/40 bg-base-100/95 px-4 py-2.5 font-mono text-xs font-bold text-base-content shadow-xl backdrop-blur-md dark:border-emerald-500/30"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              toast.tone === "error" ? "bg-rose-500" : "bg-emerald-500"
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}

      <style>{`
        .contact-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 16px 16px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), transparent 85%);
        }

        .hinge-perspective {
          perspective: 2400px;
        }

        .hinge-stack {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          transform-style: preserve-3d;
        }

        .hinge-page {
          grid-area: 1 / 1;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transition:
            transform 0.82s cubic-bezier(0.19, 1, 0.22, 1),
            opacity 0.45s ease,
            filter 0.65s ease;
          will-change: transform, opacity, filter;
        }

        .hinge-page-front {
          transform-origin: left center;
          z-index: 2;
        }
        .hinge-page-front.is-active {
          transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
          opacity: 1;
          filter: blur(0px);
          pointer-events: auto;
          visibility: visible;
        }
        .hinge-page-front.is-folded-out {
          transform: translate3d(-4%, -18px, -140px) rotateY(-108deg) scale(0.95);
          opacity: 0;
          filter: blur(2px);
          pointer-events: none;
          visibility: hidden;
        }

        .hinge-page-back {
          transform-origin: right center;
          z-index: 1;
        }
        .hinge-page-back.is-folded-out {
          transform: translate3d(4%, 18px, -140px) rotateY(108deg) scale(0.95);
          opacity: 0;
          filter: blur(2px);
          pointer-events: none;
          visibility: hidden;
        }
        .hinge-page-back.is-active {
          transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
          opacity: 1;
          filter: blur(0px);
          pointer-events: auto;
          visibility: visible;
          z-index: 2;
        }

        @keyframes contactToastEnter {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .contact-toast-enter {
          animation: contactToastEnter 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .hinge-page,
          .contact-toast-enter {
            transition: none;
            animation: none;
            filter: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;