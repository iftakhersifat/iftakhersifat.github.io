import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  MapPin,
  X,
} from "lucide-react";
import { careerTimeline } from "../../data/portfolioData";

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

const isSafeExternalUrl = (url) => {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const OrgLogo = ({ item, isCareer, size = "card" }) => {
  const rawLogoSrc = item?.logo || item?.image || "";
  const logoSrc = useMemo(() => resolveAssetPath(rawLogoSrc), [rawLogoSrc]);
  const [imgFailed, setImgFailed] = useState(false);
  const FallbackIcon = isCareer ? Briefcase : GraduationCap;

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  const sizeClasses =
    size === "modal"
      ? "h-16 w-16 rounded-2xl p-2.5"
      : "career-logo-float h-[52px] w-[52px] rounded-2xl p-2 sm:h-[60px] sm:w-[60px]";

  if (logoSrc && !imgFailed) {
    return (
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-emerald-500/35 bg-base-100/95 shadow-md shadow-black/10 ring-1 ring-inset ring-black/5 transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-400/60 dark:ring-white/10 ${sizeClasses}`}
      >
        <img
          src={logoSrc}
          alt={item.org || item.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
        {size === "card" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 to-cyan-500/15 text-emerald-500 shadow-inner transition-all duration-300 group-hover:scale-105 ${sizeClasses}`}
    >
      <FallbackIcon size={size === "modal" ? 26 : 22} />
    </div>
  );
};

const CareerDetailModal = ({ item, onClose }) => {
  const closeBtnRef = useRef(null);

  const isCareer = ["job", "career", "work", "experience"].includes(
    (item?.type || "").toLowerCase()
  );

  useEffect(() => {
    if (!item) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const highlights = Array.isArray(item.highlights)
    ? item.highlights.filter(Boolean)
    : [];
  const credentialUrl = isSafeExternalUrl(item.credentialUrl)
    ? item.credentialUrl.trim()
    : "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="career-modal-enter relative my-auto max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-emerald-500/35 bg-base-200/95 p-6 shadow-2xl ring-1 ring-inset ring-white/10 backdrop-blur-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="career-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent"
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <OrgLogo item={item} isCareer={isCareer} size="modal" />
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                {item.type || (isCareer ? "Career" : "Education")}
              </span>
              <h3
                id="career-modal-title"
                className="mt-1.5 font-mono text-lg font-extrabold leading-snug text-base-content sm:text-xl"
              >
                {item.title}
              </h3>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-base-300/80 bg-base-100/80 text-base-content/75 transition hover:border-emerald-500/50 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2.5 font-mono text-xs text-base-content/80">
          {item.org && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-base-300/70 bg-base-100/75 px-3 py-1.5">
              <Building2 size={13} className="text-emerald-500" />
              <span>{item.org}</span>
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-base-300/70 bg-base-100/75 px-3 py-1.5">
              <MapPin size={13} className="text-emerald-500" />
              <span>{item.location}</span>
            </span>
          )}
          {item.period && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
              <Calendar size={13} />
              <span>{item.period}</span>
            </span>
          )}
        </div>

        {item.desc && (
          <div className="relative z-10 mt-5 rounded-2xl border border-base-300/70 bg-base-100/65 p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              // overview
            </p>
            <p className="mt-2 text-sm leading-relaxed text-base-content/85">
              {item.desc}
            </p>
          </div>
        )}

        {highlights.length > 0 && (
          <div className="relative z-10 mt-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-base-content/60">
              // key highlights
            </p>
            <ul className="mt-2.5 space-y-2">
              {highlights.map((point, i) => (
                <li
                  key={`${point}-${i}`}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-base-content/80 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-end gap-2.5">
          {credentialUrl && (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-emerald-500/25 transition hover:-translate-y-0.5"
            >
              <span>View Credential</span>
              <ExternalLink size={14} />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-base-300/80 bg-base-100/80 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-base-content/80 transition hover:border-emerald-500/40 hover:text-base-content"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const Career = () => {
  const openerRef = useRef(null);
  const timelineRef = useRef(null);
  const lastScrollYRef = useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  const scrollDirRef = useRef("down");
  const wasIntersectingRef = useRef(false);
  const timersRef = useRef([]);
  const runIdRef = useRef(0);

  const educationItems = useMemo(
    () =>
      (Array.isArray(careerTimeline) ? careerTimeline : []).filter((item) =>
        ["education", "study", "academic"].includes(
          (item?.type || "").toLowerCase()
        )
      ),
    []
  );

  const careerItems = useMemo(
    () =>
      (Array.isArray(careerTimeline) ? careerTimeline : []).filter((item) =>
        ["job", "career", "work", "experience", "internship"].includes(
          (item?.type || "").toLowerCase()
        )
      ),
    []
  );

  const [activeTab, setActiveTab] = useState(() =>
    educationItems.length > 0 ? "education" : "career"
  );
  const [selectedItem, setSelectedItem] = useState(null);
  const [shownIndices, setShownIndices] = useState([]);
  const [lineDir, setLineDir] = useState("down");
  const [lineVisible, setLineVisible] = useState(false);

  const isEducationTab = activeTab === "education";
  const currentItems = isEducationTab ? educationItems : careerItems;
  const itemCount = currentItems.length;

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const runSequentialReveal = (direction, count) => {
    clearTimers();
    const runId = ++runIdRef.current;

    if (count <= 0) {
      setShownIndices([]);
      setLineVisible(false);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setShownIndices(Array.from({ length: count }, (_, i) => i));
      setLineVisible(true);
      return;
    }

    setLineDir(direction);
    setLineVisible(false);
    setShownIndices([]);

    const lineTimer = setTimeout(() => {
      if (runIdRef.current !== runId) return;
      setLineVisible(true);
    }, 50);
    timersRef.current.push(lineTimer);

    const order =
      direction === "up"
        ? Array.from({ length: count }, (_, i) => count - 1 - i)
        : Array.from({ length: count }, (_, i) => i);

    const stepDelay = 240;
    const initialDelay = 160;

    order.forEach((itemIdx, step) => {
      const t = setTimeout(() => {
        if (runIdRef.current !== runId) return;
        setShownIndices((prev) =>
          prev.includes(itemIdx) ? prev : [...prev, itemIdx]
        );
      }, initialDelay + step * stepDelay);
      timersRef.current.push(t);
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollYRef.current + 3) {
        scrollDirRef.current = "down";
      } else if (currentY < lastScrollYRef.current - 3) {
        scrollDirRef.current = "up";
      }
      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const target = timelineRef.current;
    if (!target) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setShownIndices(Array.from({ length: itemCount }, (_, i) => i));
      setLineVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting && !wasIntersectingRef.current) {
          wasIntersectingRef.current = true;
          runSequentialReveal(scrollDirRef.current, itemCount);
        } else if (!entry.isIntersecting) {
          wasIntersectingRef.current = false;
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [itemCount]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    clearTimers();
    runIdRef.current += 1;

    const nextCount =
      tab === "education" ? educationItems.length : careerItems.length;

    setActiveTab(tab);
    setLineVisible(true);
    setShownIndices(Array.from({ length: nextCount }, (_, i) => i));
  };

  const handleOpenModal = (item, triggerEl) => {
    openerRef.current = triggerEl;
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
    requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  };

  return (
    <section
      id="career"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-600 shadow-sm dark:text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          <span>&gt;_ timeline.log</span>
        </span>

        <h2 className="mt-3 font-mono text-2xl font-black tracking-tight text-base-content sm:text-4xl">
          <span className="bg-gradient-to-r from-base-content via-base-content to-emerald-500 bg-clip-text text-transparent">
            Education &amp; Career
          </span>
        </h2>

        <p className="mt-2 font-mono text-xs text-base-content/65 sm:text-sm">
          // my academic path and professional journey
        </p>

        {/* Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Education and Career tabs"
          className="mt-6 grid w-full max-w-xs grid-cols-2 gap-1.5 rounded-2xl border border-base-300/80 bg-base-200/85 p-1.5 backdrop-blur-md dark:border-emerald-500/20 sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isEducationTab}
            onClick={() => handleTabChange("education")}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider transition-all sm:rounded-full sm:px-5 ${
              isEducationTab
                ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-emerald-500/25"
                : "text-base-content/70 hover:bg-base-100/70 hover:text-base-content"
            }`}
          >
            <GraduationCap size={14} />
            <span>Education</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isEducationTab}
            onClick={() => handleTabChange("career")}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-wider transition-all sm:rounded-full sm:px-5 ${
              !isEducationTab
                ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-emerald-500/25"
                : "text-base-content/70 hover:bg-base-100/70 hover:text-base-content"
            }`}
          >
            <Briefcase size={14} />
            <span>Career</span>
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative mt-9 space-y-5 pl-6 sm:pl-9">
        {currentItems.length > 0 ? (
          <>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-6 left-[7px] top-6 w-[2px] rounded-full bg-gradient-to-b from-emerald-500 via-cyan-500/60 to-transparent transition-all duration-700 ease-out sm:left-[11px] ${
                lineDir === "up" ? "origin-bottom" : "origin-top"
              } ${lineVisible ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}`}
            />

            {currentItems.map((item, idx) => {
              const isCurrent =
                typeof item.period === "string" &&
                item.period.toLowerCase().includes("present");
              const isShown = shownIndices.includes(idx);
              const hiddenOffset =
                lineDir === "up" ? "-translate-y-7" : "translate-y-7";

              return (
                <div
                  key={`${activeTab}-${item.title}-${idx}`}
                  className={`group relative transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isShown
                      ? "translate-x-0 translate-y-0 opacity-100"
                      : `${hiddenOffset} opacity-0`
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-base-100 transition-transform duration-300 group-hover:scale-125 sm:-left-[31px] sm:top-8 sm:h-4 sm:w-4 ${
                      isCurrent
                        ? "border-emerald-400 ring-4 ring-emerald-500/20"
                        : "border-emerald-500"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-emerald-500 ${
                        isCurrent ? "animate-ping" : ""
                      }`}
                    />
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleOpenModal(item, e.currentTarget)}
                    className="relative w-full overflow-hidden rounded-2xl border border-base-300/85 bg-base-200/85 p-5 text-left shadow-lg shadow-black/5 ring-1 ring-inset ring-black/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/55 hover:shadow-2xl hover:shadow-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-emerald-500/20 dark:bg-base-200/80 dark:shadow-black/25 dark:ring-white/10 sm:rounded-3xl sm:p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="career-dot-grid pointer-events-none absolute inset-0 opacity-45 dark:opacity-35"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-100"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent opacity-85" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                    />

                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-4">
                        <OrgLogo item={item} isCareer={!isEducationTab} />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-mono text-base font-extrabold tracking-tight text-base-content transition-colors duration-300 group-hover:text-emerald-500 sm:text-xl">
                            {item.title}
                          </h3>
                          {item.org && (
                            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-base-content/85 sm:text-sm">
                              <Building2
                                size={14}
                                className="shrink-0 text-emerald-500"
                              />
                              <span className="break-words">{item.org}</span>
                            </p>
                          )}
                          {item.location && (
                            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-base-content/65">
                              <MapPin
                                size={13}
                                className="shrink-0 text-emerald-500"
                              />
                              <span>{item.location}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-center">
                        {item.period && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald-600 shadow-sm transition-all duration-300 group-hover:border-cyan-400/55 group-hover:bg-emerald-500/15 dark:text-emerald-400">
                            <Calendar size={12} />
                            {item.period}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full border border-base-300/80 bg-base-100/75 px-2.5 py-1.5 font-mono text-[11px] font-bold text-base-content/70 transition-all duration-300 group-hover:border-emerald-500/45 group-hover:text-emerald-500">
                          <span>Details</span>
                          <ChevronRight
                            size={14}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </>
        ) : (
          <div className="rounded-2xl border border-base-300/80 bg-base-200/75 p-6 text-center font-mono text-xs text-base-content/65">
            No {isEducationTab ? "education" : "career"} entries available yet.
          </div>
        )}
      </div>

      <CareerDetailModal item={selectedItem} onClose={handleCloseModal} />

      <style>{`
        .career-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 16px 16px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), transparent 85%);
        }

        @keyframes careerLogoFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-2.5px);
          }
        }

        @keyframes careerModalEnter {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .career-logo-float {
          animation: careerLogoFloat 4.4s ease-in-out infinite;
        }

        .career-modal-enter {
          animation: careerModalEnter 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .career-logo-float {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .career-logo-float,
          .career-modal-enter {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Career;