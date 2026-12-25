import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  X,
} from "lucide-react";
import { projectCategories, projects } from "../../data/portfolioData";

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

const isSafeUrl = (url) => {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const ProjectMedia = ({ project, variant = "card" }) => {
  const rawSrc = project?.image || project?.thumbnail || project?.cover || "";
  const resolvedSrc = useMemo(() => resolveAssetPath(rawSrc), [rawSrc]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (resolvedSrc && !failed) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-base-300/75 bg-base-100/80 ring-1 ring-inset ring-white/10 dark:border-emerald-500/20 ${
          variant === "modal" ? "aspect-video w-full" : "h-36 w-full"
        }`}
      >
        <img
          src={resolvedSrc}
          alt={project.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </div>
    );
  }

  if (variant === "modal") return null;

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 via-base-100 to-cyan-500/15 text-emerald-600 shadow-inner transition-transform duration-300 group-hover:scale-105 dark:text-emerald-400">
      <FolderGit2 size={20} />
    </div>
  );
};

const ProjectDetailModal = ({ project, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const techList = Array.isArray(project.tech) ? project.tech.filter(Boolean) : [];
  const highlights = Array.isArray(project.highlights)
    ? project.highlights.filter(Boolean)
    : [];
  const liveUrl = isSafeUrl(project.liveUrl) ? project.liveUrl.trim() : "";
  const githubUrl = isSafeUrl(project.githubUrl) ? project.githubUrl.trim() : "";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-md sm:p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="proj-modal-enter relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-[28px] border border-emerald-500/35 bg-base-200/95 p-5 shadow-2xl ring-1 ring-inset ring-white/10 backdrop-blur-2xl sm:p-7"
      >
        <div
          aria-hidden="true"
          className="proj-dot-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500"
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              <Code2 size={12} />
              <span>{project.category || "Project"}</span>
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 font-mono text-xl font-black tracking-tight text-base-content sm:text-2xl"
            >
              {project.title}
            </h3>
            {project.period && (
              <p className="mt-0.5 font-mono text-xs text-base-content/55">
                {project.period}
              </p>
            )}
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-base-300/80 bg-base-100/85 text-base-content/75 transition hover:border-emerald-500/50 hover:text-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative z-10 mt-5 space-y-4 overflow-y-auto pr-0.5">
          <ProjectMedia project={project} variant="modal" />

          <div className="rounded-2xl border border-base-300/75 bg-base-100/75 p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              // overview
            </p>
            <p className="mt-2 text-sm leading-relaxed text-base-content/85">
              {project.description}
            </p>
          </div>

          {highlights.length > 0 && (
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-base-content/60">
                // key highlights
              </p>
              <ul className="mt-2 space-y-1.5">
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

          {techList.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {techList.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-base-300/80 bg-base-100/80 px-3 py-1 font-mono text-[11px] font-semibold text-base-content/80 dark:border-emerald-500/20"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-base-300/70 pt-4 dark:border-emerald-500/15">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-base-300/80 bg-base-100/85 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-base-content/85 transition hover:border-emerald-500/50 hover:text-emerald-500"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-5 py-2 font-mono text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-emerald-500/25 transition hover:-translate-y-0.5"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, idx, onOpen }) => {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 15, active: false });

  const techList = Array.isArray(project.tech) ? project.tech : [];
  const liveUrl = isSafeUrl(project.liveUrl) ? project.liveUrl.trim() : "";
  const githubUrl = isSafeUrl(project.githubUrl) ? project.githubUrl.trim() : "";
  const hasPreview = Boolean(
    project?.image || project?.thumbnail || project?.cover
  );

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setSpot({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      onClick={(e) => onOpen(project, e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project, e.currentTarget);
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        animationDelay: `${idx * 75}ms`,
        "--sx": `${spot.x}%`,
        "--sy": `${spot.y}%`,
      }}
      className="proj-card-enter group relative flex cursor-pointer flex-col overflow-hidden rounded-[26px] border border-base-300/85 bg-gradient-to-b from-base-100/95 via-base-200/90 to-base-200/95 p-5 pl-6 text-left shadow-lg shadow-black/5 ring-1 ring-inset ring-black/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-500/55 hover:shadow-2xl hover:shadow-emerald-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-emerald-500/20 dark:shadow-black/25 dark:ring-white/10"
    >
      {/* Left editorial spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-0 top-5 w-[3px] rounded-r-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-500/75 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Dot grid */}
      <div
        aria-hidden="true"
        className="proj-dot-grid pointer-events-none absolute inset-0 opacity-35 dark:opacity-25"
      />

      {/* Cursor-tracked radial spotlight */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(260px circle at var(--sx) var(--sy), rgba(16, 185, 129, 0.16), transparent 70%)",
        }}
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          spot.active ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-500 to-transparent opacity-85"
      />

      {/* Hover sweep shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {!hasPreview && <ProjectMedia project={project} />}
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/50">
            repo_{String(idx + 1).padStart(2, "0")}
          </span>
        </div>

        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {project.category}
        </span>
      </div>

      {hasPreview && (
        <div className="relative z-10 mt-3.5">
          <ProjectMedia project={project} />
        </div>
      )}

      <h3 className="relative z-10 mt-4 font-mono text-lg font-extrabold tracking-tight text-base-content transition-colors duration-300 group-hover:text-emerald-500">
        {project.title}
      </h3>

      <p className="relative z-10 mt-2 flex-1 line-clamp-3 text-xs leading-relaxed text-base-content/75 sm:text-sm">
        {project.description}
      </p>

      {techList.length > 0 && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
          {techList.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-lg border border-base-300/80 bg-base-100/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-base-content/75 dark:border-emerald-500/15"
            >
              {t}
            </span>
          ))}
          {techList.length > 4 && (
            <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              +{techList.length - 4}
            </span>
          )}
        </div>
      )}

      <div
        className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-base-300/70 pt-3.5 dark:border-emerald-500/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-base-content/75 transition hover:text-emerald-500"
            >
              <Github size={14} />
              <span>Code</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-600 transition hover:underline dark:text-emerald-400"
            >
              <ExternalLink size={14} />
              <span>Live</span>
            </a>
          )}
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-base-300/70 bg-base-100/70 text-base-content/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-500/45 group-hover:text-emerald-500 dark:border-emerald-500/15"
        >
          <ArrowUpRight size={13} />
        </span>
      </div>
    </article>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const openerRef = useRef(null);

  const categories = useMemo(
    () => (Array.isArray(projectCategories) ? projectCategories : ["All"]),
    []
  );

  const filteredProjects = useMemo(() => {
    const list = Array.isArray(projects) ? projects : [];
    if (selectedCategory === "All") return list;
    return list.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleOpen = (project, triggerEl) => {
    openerRef.current = triggerEl;
    setActiveProject(project);
  };

  const handleClose = () => {
    setActiveProject(null);
    requestAnimationFrame(() => {
      openerRef.current?.focus();
    });
  };

  return (
    <>
      <section
        id="projects"
        className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-600 shadow-sm dark:text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span>&gt;_ projects.log</span>
          </span>

          <h2 className="mt-3 font-mono text-2xl font-black tracking-tight text-base-content sm:text-4xl">
            <span className="bg-gradient-to-r from-base-content via-base-content to-emerald-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-2 font-mono text-xs text-base-content/65 sm:text-sm">
            // full-stack builds, ML experiments, and shipped tools · click any card to open
          </p>

          <div
            role="tablist"
            aria-label="Project categories"
            className="mt-6 flex flex-wrap justify-center gap-2 rounded-2xl border border-base-300/75 bg-base-200/75 p-1.5 backdrop-blur-md dark:border-emerald-500/20 sm:rounded-full"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-4 py-1.5 font-mono text-xs font-extrabold transition-all duration-200 sm:rounded-full ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-md shadow-emerald-500/25"
                      : "text-base-content/70 hover:bg-base-100/70 hover:text-base-content"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={selectedCategory}
          className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id ?? `${project.title}-${idx}`}
              project={project}
              idx={idx}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </section>

      <ProjectDetailModal project={activeProject} onClose={handleClose} />

      <style>{`
        .proj-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 16px 16px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), transparent 85%);
        }

        @keyframes projCardEnter {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes projModalEnter {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .proj-card-enter {
          animation: projCardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .proj-modal-enter {
          animation: projModalEnter 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .proj-card-enter,
          .proj-modal-enter {
            animation: none;
          }
        }
      `}</style>
    </>
  );
};

export default Projects;