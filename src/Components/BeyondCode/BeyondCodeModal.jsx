import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Feather,
  Film,
  Gamepad2,
  Images,
  Languages,
  Loader2,
  Quote,
  Sparkles,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import { BEYOND_CODE_DATA } from "../../data/portfolioData";

const ICON_MAP = {
  memories: Sparkles,
  sports: Trophy,
  games: Gamepad2,
  "fav-series": Film,
  motivation: Quote,
  "messy-me": Feather,
};

const AUTO_CYCLE_MS = 4600;

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeQuotes(str) {
  return String(str || "").replace(/[’‘]/g, "'");
}

function HighlightedNoteText({ text, phrases, isLight, resetKey }) {
  const cleanText = String(text || "");
  const list = useMemo(
    () =>
      Array.isArray(phrases)
        ? phrases.map((p) => String(p || "").trim()).filter(Boolean)
        : [],
    [phrases]
  );

  const segments = useMemo(() => {
    if (!cleanText || list.length === 0) {
      return [{ type: "text", value: cleanText }];
    }

    const sorted = [...list].sort((a, b) => b.length - a.length);
    const normalizedText = normalizeQuotes(cleanText);
    const pattern = new RegExp(
      `(${sorted.map((p) => escapeRegExp(normalizeQuotes(p))).join("|")})`,
      "gi"
    );

    const rawParts = normalizedText.split(pattern);
    let cursor = 0;
    let markOrder = 0;

    return rawParts
      .filter((part) => part.length > 0)
      .map((part) => {
        const originalSlice = cleanText.slice(cursor, cursor + part.length);
        cursor += part.length;

        const isMatch = sorted.some(
          (p) => normalizeQuotes(p).toLowerCase() === part.toLowerCase()
        );

        if (!isMatch) {
          return { type: "text", value: originalSlice };
        }

        const order = markOrder++;
        return { type: "mark", value: originalSlice, order };
      });
  }, [cleanText, list]);

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === "text") {
          return (
            <React.Fragment key={`${resetKey}-t-${idx}`}>
              {seg.value}
            </React.Fragment>
          );
        }

        const delayMs = 320 + seg.order * 1050;

        return (
          <mark
            key={`${resetKey}-m-${seg.order}-${idx}`}
            style={{
              animationDelay: `${delayMs}ms`,
              "--beyond-mark-underline": isLight
                ? "rgba(217, 119, 6, 0.42)"
                : "rgba(52, 211, 153, 0.42)",
              backgroundImage: isLight
                ? "linear-gradient(90deg, rgba(251, 191, 36, 0.38), rgba(253, 224, 71, 0.22))"
                : "linear-gradient(90deg, rgba(52, 211, 153, 0.24), rgba(251, 191, 36, 0.16))",
            }}
            className={`beyond-mark-seq rounded-[5px] bg-transparent px-1.5 py-0.5 font-medium box-decoration-clone ${
              isLight ? "text-amber-950" : "text-emerald-50"
            }`}
          >
            {seg.value}
          </mark>
        );
      })}
    </>
  );
}

function useActiveTheme(propTheme) {
  const getTheme = () => {
    if (propTheme === "light" || propTheme === "dark") return propTheme;
    if (typeof document === "undefined") return "dark";
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  };

  const [activeTheme, setActiveTheme] = useState(getTheme);

  useEffect(() => {
    setActiveTheme(getTheme());
    if (propTheme === "light" || propTheme === "dark") return;

    const observer = new MutationObserver(() => setActiveTheme(getTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    return () => observer.disconnect();
  }, [propTheme]);

  return activeTheme;
}

function normalizeList(rawList, fallbackTitle) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .map((entry) =>
      typeof entry === "string"
        ? { src: entry, alt: fallbackTitle }
        : {
            src: entry?.src || entry?.image || "",
            alt: entry?.alt || entry?.imageAlt || fallbackTitle,
          }
    )
    .filter((entry) => Boolean(entry.src && String(entry.src).trim()));
}

function getThemeItemImages(item, theme) {
  const themedList =
    theme === "light"
      ? normalizeList(item.lightImages, item.title)
      : normalizeList(item.darkImages, item.title);

  if (themedList.length > 0) return themedList;

  const singleThemed = theme === "light" ? item.lightImage : item.darkImage;
  if (singleThemed && String(singleThemed).trim()) {
    return [{ src: singleThemed, alt: item.imageAlt || item.title }];
  }

  const baseList = normalizeList(item.images, item.title);
  if (baseList.length > 0) return baseList;

  if (item.image && String(item.image).trim()) {
    return [{ src: item.image, alt: item.imageAlt || item.title }];
  }

  return [];
}

async function translateToBangla(text) {
  const clean = String(text || "").trim();
  if (!clean) return "";

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=${encodeURIComponent(
    clean
  )}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Translation failed");
  const data = await res.json();
  if (!Array.isArray(data?.[0])) throw new Error("Unexpected format");

  return data[0].map((part) => part[0]).join("");
}

function ImageLightbox({ lightbox, onClose, onNavigate }) {
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowRight" && lightbox.images.length > 1) {
        onNavigate((lightbox.index + 1) % lightbox.images.length);
      } else if (e.key === "ArrowLeft" && lightbox.images.length > 1) {
        onNavigate(
          (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, onClose, onNavigate]);

  if (!lightbox) return null;

  const { images, index, title } = lightbox;
  const current = images[index] || images[0];
  const hasMultiple = images.length > 1;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title || "Photo preview"}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between gap-3 px-1 font-mono text-xs text-white/80">
          <div className="flex items-center gap-2 truncate">
            <span className="truncate font-bold">{title}</span>
            {hasMultiple && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-emerald-300">
                {index + 1} / {images.length}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:border-emerald-400/60 hover:bg-emerald-500/20"
          >
            <X size={16} />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/60 shadow-2xl">
          <img
            src={current.src}
            alt={current.alt || title}
            className="max-h-[78vh] w-full object-contain transition-opacity duration-700 ease-out"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((index - 1 + images.length) % images.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-xs transition hover:border-emerald-400 hover:bg-emerald-500/30"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-xs transition hover:border-emerald-400 hover:bg-emerald-500/30"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="mt-3.5 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onNavigate(i)}
                aria-label={`View photo ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === index
                    ? "w-6 bg-emerald-400"
                    : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StoryEntryCard({
  item,
  itemKey,
  isMessyTab,
  activeTheme,
  translateCacheRef,
  modalOpen,
  lightboxOpen,
  onOpenLightbox,
}) {
  const isLight = activeTheme === "light";
  const images = useMemo(
    () => getThemeItemImages(item, activeTheme),
    [item, activeTheme]
  );

  const [broken, setBroken] = useState({});
  const [loaded, setLoaded] = useState({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [textExpanded, setTextExpanded] = useState(false);

  const [lang, setLang] = useState("en");
  const [bnText, setBnText] = useState(item.noteBn || "");
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState(false);

  useEffect(() => {
    setBroken({});
    setLoaded({});
    setActiveIdx(0);
  }, [itemKey, activeTheme]);

  useEffect(() => {
    setTextExpanded(false);
    setLang("en");
    setBnText(item.noteBn || "");
    setTranslateError(false);
  }, [itemKey, item.noteBn]);

  const validImages = useMemo(
    () => images.filter((_, idx) => !broken[idx]),
    [images, broken]
  );

  useEffect(() => {
    if (activeIdx >= validImages.length) {
      setActiveIdx(0);
    }
  }, [activeIdx, validImages.length]);

  const hasImages = validImages.length > 0;
  const hasMultiple = validImages.length > 1;
  const isCycleActive = modalOpen && !lightboxOpen && hasMultiple && !isHovered;

  // Preload next image for lag-free Ken Burns cross-fade
  useEffect(() => {
    if (!hasMultiple || typeof window === "undefined") return;
    const nextImg = validImages[(activeIdx + 1) % validImages.length];
    if (!nextImg?.src) return;
    const preloader = new window.Image();
    preloader.src = nextImg.src;
  }, [activeIdx, hasMultiple, validImages]);

  useEffect(() => {
    if (!isCycleActive) return;

    const interval = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % validImages.length);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(interval);
  }, [isCycleActive, validImages.length]);

  const noteText = item.note || "";
  const displayedNote = lang === "bn" && bnText ? bnText : noteText;
  const activeHighlights =
    lang === "bn" ? item.highlightsBn || [] : item.highlights || [];
  const isLongNote = displayedNote.length > 155;

  const handleToggleTranslate = async (e) => {
    e.stopPropagation();
    if (lang === "bn") {
      setLang("en");
      return;
    }

    if (bnText) {
      setLang("bn");
      return;
    }

    const cached = translateCacheRef.current.get(noteText);
    if (cached) {
      setBnText(cached);
      setLang("bn");
      return;
    }

    setTranslating(true);
    setTranslateError(false);
    try {
      const translated = await translateToBangla(noteText);
      if (translated) {
        translateCacheRef.current.set(noteText, translated);
        setBnText(translated);
        setLang("bn");
      }
    } catch {
      setTranslateError(true);
    } finally {
      setTranslating(false);
    }
  };

  const currentLoaded = Boolean(loaded[validImages[activeIdx]?.src]);

  return (
    <article
      className={`group overflow-hidden rounded-2xl backdrop-blur-sm transition-all duration-300 ${
        isLight
          ? isMessyTab
            ? "border border-dashed border-emerald-600/40 bg-white hover:border-emerald-600/70"
            : "border border-slate-200/90 bg-white shadow-xs hover:border-emerald-500/50 hover:shadow-md"
          : isMessyTab
            ? "border border-dashed border-emerald-500/30 bg-base-100/80 hover:border-emerald-400/55"
            : "border border-base-300/75 bg-base-100/80 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5"
      }`}
    >
      <div
        className={`grid grid-cols-1 transition-all duration-500 ease-out ${
          hasImages
            ? textExpanded
              ? "sm:grid-cols-[116px_1fr]"
              : "sm:grid-cols-[310px_1fr]"
            : "sm:grid-cols-1"
        }`}
      >
        {hasImages && (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() =>
              onOpenLightbox({
                images: validImages,
                index: activeIdx,
                title: item.title,
              })
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenLightbox({
                  images: validImages,
                  index: activeIdx,
                  title: item.title,
                });
              }
            }}
            aria-label={`View ${item.title} photo`}
            className={`relative h-52 w-full shrink-0 cursor-pointer select-none overflow-hidden border-b transition-all duration-500 ease-out sm:border-b-0 sm:border-r ${
              isLight
                ? "border-slate-200/80 bg-slate-100"
                : "border-base-300/60 bg-base-200"
            } ${textExpanded ? "sm:h-full sm:min-h-[160px]" : "sm:h-60"}`}
          >
            {!currentLoaded && (
              <div
                aria-hidden="true"
                className="beyond-shimmer absolute inset-0 z-0"
              />
            )}

            {validImages.map((img, idx) => {
              const isActive = idx === activeIdx;
              const driftName =
                idx % 2 === 0 ? "beyondKenBurnsA" : "beyondKenBurnsB";

              return (
                <img
                  key={`${activeTheme}-${img.src}-${idx}`}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  draggable={false}
                  onLoad={() =>
                    setLoaded((prev) =>
                      prev[img.src] ? prev : { ...prev, [img.src]: true }
                    )
                  }
                  onError={() => {
                    const originalIdx = images.findIndex(
                      (orig) => orig.src === img.src
                    );
                    if (originalIdx !== -1) {
                      setBroken((prev) => ({ ...prev, [originalIdx]: true }));
                    }
                  }}
                  style={{
                    animation:
                      hasMultiple && isActive && !isHovered
                        ? `${driftName} 11s ease-in-out infinite alternate`
                        : undefined,
                    transition:
                      "opacity 1400ms cubic-bezier(0.22, 1, 0.36, 1), transform 1400ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={`absolute inset-0 h-full w-full object-cover ${
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 scale-[1.06] opacity-0"
                  }`}
                />
              );
            })}

            {hasMultiple && (
              <>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-2.5 top-2.5 z-20 flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 backdrop-blur-xs"
                >
                  {validImages.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => setActiveIdx(dotIdx)}
                      aria-label={`Photo ${dotIdx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-700 ${
                        dotIdx === activeIdx
                          ? "w-4 bg-emerald-400"
                          : "w-1.5 bg-white/55 hover:bg-white/85"
                      }`}
                    />
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-black/25"
                >
                  <div
                    key={`${itemKey}-${activeIdx}-${isCycleActive ? "run" : "pause"}`}
                    style={{
                      animationDuration: `${AUTO_CYCLE_MS}ms`,
                      animationPlayState: isCycleActive ? "running" : "paused",
                    }}
                    className="beyond-cycle-bar h-full bg-gradient-to-r from-emerald-400 to-cyan-300"
                  />
                </div>
              </>
            )}
          </div>
        )}

        <div
          className={`flex min-h-[188px] flex-col justify-between p-4 sm:min-h-[240px] sm:p-5 ${
            textExpanded ? "bg-emerald-500/[0.03]" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${
                  isLight ? "text-emerald-700" : "text-emerald-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLight ? "bg-emerald-600/85" : "bg-emerald-400/80"
                  }`}
                />
                {item.tag}
              </span>

              <div className="flex items-center gap-1.5">
                {noteText && (
                  <button
                    type="button"
                    onClick={handleToggleTranslate}
                    disabled={translating}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                      lang === "bn"
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : isLight
                          ? "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500/45 hover:text-emerald-700"
                          : "border-base-300/70 bg-base-200/70 text-base-content/70 hover:border-emerald-500/45 hover:text-emerald-400"
                    }`}
                    title={lang === "bn" ? "Show English" : "Translate to Bangla"}
                  >
                    {translating ? (
                      <Loader2 size={10} className="animate-spin" />
                    ) : (
                      <Languages size={10} />
                    )}
                    <span>{lang === "bn" ? "EN" : "BN"}</span>
                  </button>
                )}

                {hasImages && (
                  <button
                    type="button"
                    onClick={() => setTextExpanded((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                      isLight
                        ? "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500/45 hover:text-emerald-700"
                        : "border-base-300/70 bg-base-200/70 text-base-content/70 hover:border-emerald-500/45 hover:text-emerald-400"
                    }`}
                    title={
                      textExpanded
                        ? "Show full photo"
                        : "Focus note & shift photo"
                    }
                  >
                    {textExpanded ? (
                      <>
                        <Images size={10} />
                        <span>photo</span>
                      </>
                    ) : (
                      <span>focus</span>
                    )}
                  </button>
                )}

                <span
                  className={`font-mono text-[10px] ${
                    isLight ? "text-slate-400" : "text-base-content/35"
                  }`}
                >
                  #{String(itemKey.split("-").pop()).padStart(2, "0")}
                </span>
              </div>
            </div>

            <h4
              className={`mt-2 font-mono text-sm font-bold sm:text-base ${
                isLight ? "text-slate-900" : "text-base-content"
              }`}
            >
              {item.title}
            </h4>

            <p
              onClick={() => {
                if (hasImages || isLongNote) {
                  setTextExpanded((prev) => !prev);
                }
              }}
              className={`mt-2 text-sm leading-relaxed ${
                isLight
                  ? isMessyTab
                    ? "italic text-slate-700"
                    : "text-slate-600"
                  : isMessyTab
                    ? "italic text-base-content/80"
                    : "text-base-content/75"
              } ${!textExpanded && isLongNote ? "line-clamp-4" : ""} ${
                hasImages || isLongNote ? "cursor-pointer" : ""
              }`}
            >
              <HighlightedNoteText
                text={displayedNote}
                phrases={activeHighlights}
                isLight={isLight}
                resetKey={`${itemKey}-${lang}-${textExpanded ? "exp" : "cmp"}`}
              />
            </p>

            {translateError && (
              <p className="mt-1.5 font-mono text-[10px] text-rose-500">
                Couldn&apos;t translate right now — try again.
              </p>
            )}
          </div>

          {isLongNote && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setTextExpanded((prev) => !prev)}
                className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold transition ${
                  isLight
                    ? "text-emerald-700 hover:text-emerald-600"
                    : "text-emerald-400 hover:text-emerald-300"
                }`}
              >
                <span>{textExpanded ? "Show less" : "Read more"}</span>
                {textExpanded ? (
                  <ChevronUp size={13} />
                ) : (
                  <ChevronDown size={13} />
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function BeyondCodeModal({ open, onClose, theme }) {
  const activeTheme = useActiveTheme(theme);
  const isLight = activeTheme === "light";

  const tabs = useMemo(() => BEYOND_CODE_DATA?.tabs || [], []);
  const fallbackId = BEYOND_CODE_DATA?.defaultTab || tabs[0]?.id || "memories";

  const [activeId, setActiveId] = useState(fallbackId);
  const [lightbox, setLightbox] = useState(null);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const translateCacheRef = useRef(new Map());

  useEffect(() => {
    if (open) {
      setActiveId(fallbackId);
    } else {
      setLightbox(null);
      setCopiedQuote(false);
    }
  }, [open, fallbackId]);

  useEffect(() => {
    if (!open || lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      const num = Number(e.key);
      if (num >= 1 && num <= tabs.length) {
        setActiveId(tabs[num - 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, lightbox, onClose, tabs]);

  if (!open || tabs.length === 0) return null;

  const current = tabs.find((t) => t.id === activeId) || tabs[0];
  const items = current.items || [];
  const isMessyTab = current.id === "messy-me";

  const handleCopyQuote = async () => {
    if (!current.quote) return;
    try {
      await navigator.clipboard.writeText(current.quote);
      setCopiedQuote(true);
      window.setTimeout(() => setCopiedQuote(false), 1600);
    } catch {
      setCopiedQuote(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes beyondKenBurnsA {
          0% { transform: scale(1.01) translate3d(0, 0, 0); }
          100% { transform: scale(1.08) translate3d(-1.5%, -1%, 0); }
        }
        @keyframes beyondKenBurnsB {
          0% { transform: scale(1.07) translate3d(1.5%, 0.5%, 0); }
          100% { transform: scale(1.01) translate3d(-0.5%, -1%, 0); }
        }
        @keyframes beyondMarkerSweep {
          0% {
            background-size: 0% 100%;
            box-shadow: inset 0 0 0 0 transparent;
          }
          68% {
            background-size: 100% 100%;
          }
          100% {
            background-size: 100% 100%;
            box-shadow: inset 0 -1.5px 0 var(--beyond-mark-underline);
          }
        }
        @keyframes beyondCycleBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @keyframes beyondShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .beyond-mark-seq {
          background-repeat: no-repeat;
          background-position: left center;
          background-size: 0% 100%;
          animation: beyondMarkerSweep 1550ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .beyond-cycle-bar {
          animation: beyondCycleBar linear forwards;
        }
        .beyond-shimmer {
          background: linear-gradient(
            90deg,
            rgba(148, 163, 184, 0.14) 25%,
            rgba(148, 163, 184, 0.28) 50%,
            rgba(148, 163, 184, 0.14) 75%
          );
          background-size: 200% 100%;
          animation: beyondShimmer 1.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .beyond-mark-seq {
            animation: none;
            background-size: 100% 100%;
            box-shadow: inset 0 -1.5px 0 var(--beyond-mark-underline);
          }
          .beyond-cycle-bar,
          .beyond-shimmer {
            animation: none;
          }
        }
      `}</style>

      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6 ${
          isLight ? "bg-slate-950/45" : "bg-black/80"
        }`}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Beyond Code"
      >
        <div
          className={`relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[30px] border shadow-2xl ring-1 ring-inset ${
            isLight
              ? "border-slate-200/90 bg-white/95 shadow-slate-900/15 ring-black/5"
              : "border-emerald-500/25 bg-base-200/95 shadow-black/50 ring-white/10"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full shrink-0 bg-gradient-to-r from-transparent via-emerald-500/85 via-50% to-cyan-500/75"
          />

          <div
            className={`flex shrink-0 items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-7 ${
              isLight
                ? "border-slate-200/80 bg-slate-50/90"
                : "border-base-300/70 bg-base-100/55"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs">
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-emerald-500/10 ${
                  isLight
                    ? "border-emerald-600/25 text-emerald-700"
                    : "border-emerald-500/30 text-emerald-400"
                }`}
              >
                <Terminal size={13} />
              </span>
              <span
                className={`truncate font-bold tracking-tight ${
                  isLight ? "text-slate-900" : "text-base-content"
                }`}
              >
                beyond_code
              </span>
              <span
                className={`hidden sm:inline ${
                  isLight ? "text-slate-400" : "text-base-content/35"
                }`}
              >
                /
              </span>
              <span
                className={`hidden truncate font-medium sm:inline ${
                  isLight ? "text-emerald-700" : "text-emerald-400/90"
                }`}
              >
                {current.id}.mdx
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`hidden font-mono text-[10px] sm:inline ${
                  isLight ? "text-slate-400" : "text-base-content/40"
                }`}
              >
                1–{tabs.length} tabs · Esc
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
                  isLight
                    ? "border-slate-200 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-emerald-700"
                    : "border-base-300/80 bg-base-200/80 text-base-content/70 hover:border-emerald-500/50 hover:text-emerald-400"
                }`}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <nav
            aria-label="Chapters"
            className={`flex shrink-0 items-center gap-2 overflow-x-auto border-b px-4 py-2.5 sm:px-7 ${
              isLight
                ? "border-slate-200/80 bg-slate-50/65"
                : "border-base-300/70 bg-base-100/40"
            }`}
          >
            {tabs.map((tab, idx) => {
              const Icon = ICON_MAP[tab.id] || Sparkles;
              const active = tab.id === current.id;
              const count = tab.items?.length || 0;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`group inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? isLight
                        ? "border-emerald-600/35 bg-emerald-500/12 font-bold text-emerald-800 shadow-xs"
                        : "border-emerald-500/40 bg-gradient-to-r from-emerald-500/18 to-cyan-500/10 font-bold text-emerald-300 shadow-xs"
                      : isLight
                        ? "border-transparent bg-transparent text-slate-600 hover:bg-white/80 hover:text-slate-900"
                        : "border-transparent bg-transparent text-base-content/65 hover:bg-base-200/75 hover:text-base-content"
                  }`}
                >
                  <Icon
                    size={13}
                    className={
                      active
                        ? isLight
                          ? "text-emerald-700"
                          : "text-emerald-400"
                        : isLight
                          ? "text-slate-400 group-hover:text-emerald-600"
                          : "text-base-content/45 group-hover:text-emerald-400/80"
                    }
                  />
                  <span className="whitespace-nowrap">{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      active
                        ? isLight
                          ? "bg-emerald-600/15 text-emerald-800"
                          : "bg-emerald-500/20 text-emerald-300"
                        : isLight
                          ? "bg-slate-200/70 text-slate-500"
                          : "bg-base-300/60 text-base-content/45"
                    }`}
                  >
                    {count}
                  </span>
                  <span className="sr-only">Chapter 0{idx + 1}</span>
                </button>
              );
            })}
          </nav>

          <div
            className={`relative flex-1 overflow-y-auto p-5 sm:p-7 ${
              isLight ? "bg-slate-50/40" : "bg-transparent"
            }`}
            style={{
              backgroundImage: isLight
                ? "radial-gradient(rgba(15, 23, 42, 0.06) 1px, transparent 1px)"
                : "radial-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 blur-3xl"
            />

            <header
              className={`relative z-10 flex flex-wrap items-end justify-between gap-3 border-b pb-4 ${
                isLight ? "border-slate-200/85" : "border-base-300/65"
              }`}
            >
              <div>
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                    isLight ? "text-emerald-700" : "text-emerald-400/85"
                  }`}
                >
                  {current.label}
                </span>
                <h3
                  className={`mt-1 font-mono text-xl font-extrabold tracking-tight sm:text-2xl ${
                    isLight ? "text-slate-900" : "text-base-content"
                  }`}
                >
                  {current.title}
                </h3>
                {current.subtitle && (
                  <p
                    className={`mt-1 font-mono text-xs ${
                      isLight ? "text-slate-500" : "text-base-content/55"
                    }`}
                  >
                    {current.subtitle}
                  </p>
                )}
              </div>

              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                  isLight
                    ? "border-slate-200 bg-white text-slate-600"
                    : "border-base-300/75 bg-base-100/70 text-base-content/60"
                }`}
              >
                {items.length} {items.length === 1 ? "entry" : "entries"}
              </span>
            </header>

            <div className="relative z-10 mt-5 space-y-4">
              {items.map((item, idx) => (
                <StoryEntryCard
                  key={`${current.id}-${idx}`}
                  item={item}
                  itemKey={`${current.id}-${idx}`}
                  isMessyTab={isMessyTab}
                  activeTheme={activeTheme}
                  translateCacheRef={translateCacheRef}
                  modalOpen={open}
                  lightboxOpen={Boolean(lightbox)}
                  onOpenLightbox={setLightbox}
                />
              ))}
            </div>

            {current.quote && (
              <blockquote
                className={`relative z-10 mt-6 flex items-start justify-between gap-3 rounded-r-2xl border-l-2 bg-emerald-500/8 px-4 py-3 font-mono text-xs italic leading-relaxed ${
                  isLight
                    ? "border-emerald-600/85 text-slate-700"
                    : "border-emerald-400/85 text-base-content/85"
                }`}
              >
                <span>&ldquo;{current.quote}&rdquo;</span>
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  aria-label="Copy quote"
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[10px] not-italic transition ${
                    isLight
                      ? "border-slate-200 bg-white text-slate-600 hover:border-emerald-500/45 hover:text-emerald-700"
                      : "border-base-300/70 bg-base-100/70 text-base-content/65 hover:border-emerald-500/45 hover:text-emerald-400"
                  }`}
                >
                  {copiedQuote ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedQuote ? "Copied" : "Copy"}</span>
                </button>
              </blockquote>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        lightbox={lightbox}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </>
  );
}