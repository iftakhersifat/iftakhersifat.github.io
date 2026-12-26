import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const LOG_LINES = [
  { at: 0, text: "resolving routes & styles" },
  { at: 35, text: "hydrating components" },
  { at: 72, text: "verifying media assets" },
  { at: 95, text: "workspace ready" },
];

const Preloader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return !window.sessionStorage.getItem("dev-preloader-shown");
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(4);
  const [fading, setFading] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(
    typeof document !== "undefined" && document.readyState === "complete"
  );

  useEffect(() => {
    if (!visible) return undefined;

    try {
      window.sessionStorage.setItem("dev-preloader-shown", "true");
    } catch {
      // Ignore storage restrictions
    }

    const onLoad = () => setPageLoaded(true);
    if (document.readyState !== "complete") {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Safety fallback so slow assets never trap the user
    const safetyTimer = setTimeout(() => setPageLoaded(true), 3600);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (pageLoaded) {
          const next = prev + Math.max(5, (100 - prev) * 0.22);
          return next >= 99.2 ? 100 : Math.round(next);
        }
        // Hold smoothly around 92% until window load fires
        if (prev >= 92) return 92;
        const step = prev < 40 ? 4 : prev < 75 ? 2 : 1;
        return Math.min(92, prev + step);
      });
    }, 165);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(safetyTimer);
      clearInterval(interval);
    };
  }, [visible, pageLoaded]);

  useEffect(() => {
    if (!visible || progress < 100) return undefined;

    const fadeTimer = setTimeout(() => setFading(true), 480);
    const hideTimer = setTimeout(() => setVisible(false), 980);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible, progress]);

  if (!visible) return null;

  const brandLabel = developerInfo?.brandName || developerInfo?.name || "dev";
  const currentLog =
    [...LOG_LINES].reverse().find((item) => progress >= item.at)?.text ||
    LOG_LINES[0].text;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-base-100 transition-opacity duration-700 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="preloader-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-45"
      />

      {/* Top hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/55 to-transparent"
      />

      {/* Soft ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-500/18 via-teal-400/10 to-cyan-500/18 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-5 px-6">
        {/* Framed terminal mark */}
        <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-hidden rounded-2xl border border-emerald-500/35 bg-base-200/85 text-emerald-500 shadow-xl shadow-emerald-500/10 ring-1 ring-inset ring-white/10 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="preloader-sheen pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-300/15 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-tl border-l-2 border-t-2 border-emerald-400/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-br border-b-2 border-r-2 border-cyan-400/80"
          />
          <Terminal size={29} className="relative z-10 text-emerald-500" />
        </div>

        {/* Brand & live status */}
        <div className="text-center font-mono">
          <p className="text-base font-extrabold tracking-wider text-base-content">
            <span className="text-emerald-500">&lt;</span>
            {brandLabel}
            <span className="text-cyan-400"> /&gt;</span>
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-[11px] tracking-[0.14em] text-base-content/65">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
            <span>{currentLog}</span>
          </div>
        </div>

        {/* Progress bar + percentage readout */}
        <div className="w-full">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-base-content/55">
            <span>LOADING PORTFOLIO</span>
            <span className="tabular-nums text-emerald-500">{progress}%</span>
          </div>
          <div className="relative h-1 w-full overflow-visible rounded-full bg-base-300/80 ring-1 ring-inset ring-emerald-500/15">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .preloader-grid {
          background-image:
            linear-gradient(to right, rgba(16, 185, 129, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 185, 129, 0.06) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 65% 55% at 50% 50%, #000 20%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 65% 55% at 50% 50%, #000 20%, transparent 100%);
        }

        @keyframes preloaderSheen {
          0% {
            transform: translateX(-120%);
          }
          65%, 100% {
            transform: translateX(140%);
          }
        }

        .preloader-sheen {
          animation: preloaderSheen 1.65s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .preloader-sheen {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Preloader;