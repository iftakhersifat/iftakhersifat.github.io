import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { testimonials } from "../../data/portfolioData";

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

const getInitials = (name = "") => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getProofList = (item) => {
  if (Array.isArray(item?.proofs) && item.proofs.length > 0) {
    return item.proofs
      .map((entry) => (typeof entry === "string" ? entry : entry?.src || ""))
      .filter((src) => Boolean(src && String(src).trim()));
  }
  if (item?.proofImage && String(item.proofImage).trim()) {
    return [item.proofImage];
  }
  return [];
};

const AuthorMark = ({ item, size = "card" }) => {
  const avatarSrc = useMemo(
    () => resolveAssetPath(item?.avatar || item?.image || ""),
    [item?.avatar, item?.image]
  );
  const [imgFailed, setImgFailed] = useState(false);
  const initials = useMemo(() => getInitials(item?.name), [item?.name]);

  useEffect(() => {
    setImgFailed(false);
  }, [avatarSrc]);

  const dims =
    size === "modal"
      ? "h-11 w-11 rounded-2xl sm:h-12 sm:w-12"
      : "h-10 w-10 rounded-xl sm:h-11 sm:w-11";

  if (avatarSrc && !imgFailed) {
    return (
      <img
        src={avatarSrc}
        alt={item.name}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${dims} shrink-0 border border-emerald-500/35 object-cover ring-2 ring-emerald-500/10`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dims} flex shrink-0 items-center justify-center border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 via-base-100 to-cyan-500/15 font-mono text-xs font-extrabold tracking-wider text-emerald-700 shadow-inner dark:text-emerald-300`}
    >
      {initials}
    </div>
  );
};

const ProofModal = ({ item, onClose }) => {
  const proofs = useMemo(() => getProofList(item), [item]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [failedMap, setFailedMap] = useState({});
  const closeRef = useRef(null);

  useEffect(() => {
    setActiveIdx(0);
    setZoomed(false);
    setFailedMap({});
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && proofs.length > 1) {
        setActiveIdx((i) => (i + 1) % proofs.length);
        setZoomed(false);
      } else if (e.key === "ArrowLeft" && proofs.length > 1) {
        setActiveIdx((i) => (i - 1 + proofs.length) % proofs.length);
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose, proofs.length]);

  if (!item) return null;

  const resolvedSrc = resolveAssetPath(proofs[activeIdx] || "");
  const isFailed = Boolean(failedMap[activeIdx]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Conversation proof for ${item.name}`}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 px-3 pb-5 pt-20 backdrop-blur-md sm:px-5 sm:pb-8 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[calc(100dvh-6.25rem)] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-emerald-500/30 bg-base-200/95 shadow-2xl ring-1 ring-inset ring-white/10 backdrop-blur-2xl sm:max-h-[calc(100dvh-8rem)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500"
        />

        {/* Always-visible modal header + close action */}
        <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b border-base-300/70 bg-base-200/95 px-4 py-3.5 backdrop-blur-xl sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
            <AuthorMark item={item} size="modal" />
            <div className="min-w-0">
              <h3 className="truncate font-mono text-sm font-extrabold text-base-content sm:text-lg">
                {item.name}
              </h3>
              <p className="truncate font-mono text-[11px] text-emerald-600 dark:text-emerald-400 sm:text-xs">
                {item.role}
                {item.period ? ` · ${item.period}` : ""}
              </p>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close proof view"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-base-300/80 bg-base-100/90 px-2.5 font-mono text-xs font-semibold text-base-content/80 transition hover:border-emerald-500/50 hover:text-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:px-3"
          >
            <X size={16} />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>

        {/* Scrollable body for long quotes & proof screenshots */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <blockquote className="rounded-2xl border border-emerald-500/20 bg-base-100/80 p-4 text-sm leading-[1.85] text-base-content/90 sm:p-5">
            &ldquo;{item.quote}&rdquo;
          </blockquote>

          <div className="mt-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-base-content/65">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                <ImageIcon size={13} />
                <span>Conversation proof</span>
              </span>

              <div className="flex items-center gap-1.5">
                {proofs.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIdx(
                          (i) => (i - 1 + proofs.length) % proofs.length
                        );
                        setZoomed(false);
                      }}
                      aria-label="Previous proof"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-base-300/75 bg-base-100/85 text-base-content/75 transition hover:border-emerald-500/45 hover:text-emerald-500"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span className="px-1 text-[10px]">
                      {activeIdx + 1} / {proofs.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIdx((i) => (i + 1) % proofs.length);
                        setZoomed(false);
                      }}
                      aria-label="Next proof"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-base-300/75 bg-base-100/85 text-base-content/75 transition hover:border-emerald-500/45 hover:text-emerald-500"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </>
                )}

                {resolvedSrc && !isFailed && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="ml-1 inline-flex items-center gap-1 rounded-lg border border-base-300/75 bg-base-100/85 px-2.5 py-1 text-[10px] font-semibold text-base-content/75 transition hover:border-emerald-500/45 hover:text-emerald-500"
                  >
                    {zoomed ? <ZoomOut size={12} /> : <ZoomIn size={12} />}
                    <span>{zoomed ? "Fit" : "Zoom"}</span>
                  </button>
                )}
              </div>
            </div>

            {resolvedSrc && !isFailed ? (
              <div className="max-h-[46vh] overflow-auto rounded-2xl border border-base-300/80 bg-base-100/90">
                <img
                  src={resolvedSrc}
                  alt={`${item.name} conversation proof ${activeIdx + 1}`}
                  onClick={() => setZoomed((z) => !z)}
                  onError={() =>
                    setFailedMap((prev) => ({ ...prev, [activeIdx]: true }))
                  }
                  className={`cursor-zoom-in transition-all duration-300 ${
                    zoomed
                      ? "w-[170%] max-w-none cursor-zoom-out"
                      : "max-h-[44vh] w-full object-contain"
                  }`}
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-base-300/80 bg-base-100/50 p-6 text-center font-mono text-xs text-base-content/55">
                No conversation screenshot attached yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StudioCard = ({
  item,
  index,
  isHeld,
  onHoldChange,
  onOpenProof,
  wasDraggedRef,
}) => {
  const hasProof = useMemo(() => getProofList(item).length > 0, [item]);
  const quoteText = String(item?.quote || "");
  const isLongQuote = quoteText.length > 140;

  const handleClick = () => {
    if (wasDraggedRef.current) return;
    onOpenProof(item);
  };

  return (
    <article
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenProof(item);
        }
      }}
      onMouseEnter={() => onHoldChange(true)}
      onMouseLeave={() => onHoldChange(false)}
      onFocus={() => onHoldChange(true)}
      onBlur={() => onHoldChange(false)}
      className={`group relative flex w-[86vw] max-w-[345px] shrink-0 cursor-pointer select-none flex-col gap-4 overflow-hidden rounded-[28px] border bg-gradient-to-b from-base-100/95 via-base-200/90 to-base-200/95 p-5 pl-6 text-left ring-1 ring-inset ring-black/5 backdrop-blur-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:ring-white/10 sm:w-[375px] sm:max-w-none md:w-[400px] lg:w-[420px] lg:p-6 lg:pl-7 ${
        isHeld
          ? "-translate-y-1 border-emerald-500/60 shadow-2xl shadow-emerald-500/15"
          : "border-base-300/80 shadow-lg shadow-black/5 hover:-translate-y-1 hover:border-emerald-500/45 dark:border-emerald-500/20"
      }`}
    >
      {/* Left editorial spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-0 top-5 w-[3px] rounded-r-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-500/70 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Subtle dot matrix */}
      <div
        aria-hidden="true"
        className="t-dot-grid pointer-events-none absolute inset-0 opacity-35 dark:opacity-25"
      />

      {/* Top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-emerald-500/80 via-cyan-400/50 to-transparent"
      />

      {/* Hover sweep shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />

      {/* Ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
      />

      {/* Header row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600/90 dark:text-emerald-400/90">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/75" />
          <span>log_{String(index + 1).padStart(2, "0")}</span>
        </span>

        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300 ${
            hasProof
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/15 dark:text-emerald-300"
              : "border-base-300/70 bg-base-100/65 text-base-content/60 group-hover:border-emerald-500/35 group-hover:text-emerald-600 dark:border-emerald-500/15 dark:group-hover:text-emerald-400"
          }`}
        >
          <span>{hasProof ? "Proof" : "Note"}</span>
          <ArrowUpRight size={11} />
        </span>
      </div>

      {/* Quote */}
      <blockquote className="relative z-10">
        <p className="line-clamp-4 text-[14px] leading-[1.82] text-base-content/90 sm:text-[14.5px]">
          <span
            aria-hidden="true"
            className="mr-1.5 font-serif text-lg font-bold text-emerald-500/80"
          >
            &ldquo;
          </span>
          {quoteText}
          <span
            aria-hidden="true"
            className="ml-1 font-serif text-lg font-bold text-emerald-500/80"
          >
            &rdquo;
          </span>
        </p>
        {isLongQuote && (
          <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 underline decoration-emerald-500/40 underline-offset-4 dark:text-emerald-400">
            See more
          </span>
        )}
      </blockquote>

      {/* Footer */}
      <footer className="relative z-10 mt-auto flex items-center justify-between gap-3 border-t border-base-300/70 pt-3.5 dark:border-emerald-500/15">
        <div className="flex min-w-0 items-center gap-3">
          <AuthorMark item={item} />
          <div className="min-w-0">
            <p className="truncate font-mono text-sm font-extrabold tracking-tight text-base-content transition-colors duration-300 group-hover:text-emerald-500">
              {item.name}
            </p>
            <p className="truncate font-mono text-xs text-emerald-600 dark:text-emerald-400">
              {item.role}
            </p>
          </div>
        </div>

        {item.period && (
          <span className="shrink-0 rounded-md border border-base-300/60 bg-base-100/60 px-2 py-0.5 font-mono text-[10px] text-base-content/55 dark:border-emerald-500/15">
            {item.period}
          </span>
        )}
      </footer>
    </article>
  );
};

const Testimonials = () => {
  const list = Array.isArray(testimonials) ? testimonials : [];
  const trackRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });
  const wasDraggedRef = useRef(false);

  const [hoverHold, setHoverHold] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeProof, setActiveProof] = useState(null);
  const [tabHidden, setTabHidden] = useState(false);

  const isHeld = hoverHold || isDragging || activeProof !== null;
  const shouldDrift = !isHeld && !tabHidden && list.length > 1;

  const loopedItems = useMemo(
    () => (list.length === 0 ? [] : [...list, ...list]),
    [list]
  );

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const normalizeScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const half = track.scrollWidth / 2;
    if (half <= 0) return;
    if (track.scrollLeft < 0) track.scrollLeft += half;
    else if (track.scrollLeft >= half) track.scrollLeft -= half;
  }, []);

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: track.scrollLeft,
    };
    wasDraggedRef.current = false;
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    const track = trackRef.current;
    if (!dragRef.current.active || !track) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) wasDraggedRef.current = true;
    track.scrollLeft = dragRef.current.startScroll - dx;
    normalizeScroll();
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      wasDraggedRef.current = false;
    }, 80);
  };

  if (list.length === 0) return null;

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22"
    >
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-600 shadow-sm dark:text-emerald-400">
          <span
            className={`h-1.5 w-1.5 rounded-full bg-emerald-500 ${
              shouldDrift ? "animate-pulse" : ""
            }`}
          />
          <span>&gt;_ testimonials.log</span>
        </span>

        <h2 className="mt-3 font-mono text-2xl font-black tracking-tight text-base-content sm:text-4xl">
          <span className="bg-gradient-to-r from-base-content via-base-content to-emerald-500 bg-clip-text text-transparent">
            What People Say
          </span>
        </h2>

        <p className="mt-2 font-mono text-xs text-base-content/65 sm:text-sm">
          // notes from collaborators, mentors, and teams I&apos;ve shipped with
        </p>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`t-mask relative mt-8 touch-pan-y overflow-x-auto pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          style={{
            animationPlayState: shouldDrift ? "running" : "paused",
          }}
          className="t-marquee flex w-max items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
        >
          {loopedItems.map((item, idx) => (
            <StudioCard
              key={`${item.id ?? item.name}-${idx}`}
              item={item}
              index={idx % list.length}
              isHeld={isHeld}
              onHoldChange={setHoverHold}
              onOpenProof={setActiveProof}
              wasDraggedRef={wasDraggedRef}
            />
          ))}
        </div>
      </div>

      <ProofModal item={activeProof} onClose={() => setActiveProof(null)} />

      <style>{`
        .t-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 16px 16px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), transparent 85%);
        }

        @keyframes tMarqueeRtl {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .t-marquee {
          animation: tMarqueeRtl 28s linear infinite;
          will-change: transform;
        }

        .t-mask {
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 3%,
            black 97%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 3%,
            black 97%,
            transparent 100%
          );
        }

        @media (min-width: 768px) {
          .t-mask {
            mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 6%,
              black 94%,
              transparent 100%
            );
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 6%,
              black 94%,
              transparent 100%
            );
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .t-marquee {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;