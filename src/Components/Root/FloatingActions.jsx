import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, MessageCircle } from "lucide-react";
import { developerInfo } from "../../data/portfolioData";

const FloatingActions = () => {
  const [showUp, setShowUp] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === "undefined") return true;
    return document.documentElement.getAttribute("data-theme") !== "light";
  });

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setScrollProgress(progress);
      setShowUp(scrollTop > 320);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    const root = document.documentElement;
    const syncTheme = () => {
      setIsDark(root.getAttribute("data-theme") !== "light");
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer.disconnect();
    };
  }, []);

  const handleScrollToggle = () => {
    if (showUp) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const cleanPhone = String(developerInfo?.whatsappNumber || "").replace(
    /[^\d]/g,
    ""
  );
  const whatsappUrl = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        developerInfo?.whatsappMessage ||
          "Hi! I visited your portfolio and would like to connect."
      )}`
    : "";

  const size = 48;
  const strokeWidth = 2.2;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);
  const progressPercent = Math.round(scrollProgress * 100);

  const whatsappStyle = isDark
    ? {
        background:
          "linear-gradient(145deg, #34d399 0%, #14b8a6 52%, #0891b2 100%)",
        borderColor: "rgba(167, 243, 208, 0.45)",
        color: "#032624",
        boxShadow:
          "0 18px 36px -10px rgba(16, 185, 129, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.45)",
      }
    : {
        background:
          "linear-gradient(145deg, #059669 0%, #0d9488 55%, #0284c7 100%)",
        borderColor: "rgba(255, 255, 255, 0.65)",
        color: "#ffffff",
        boxShadow:
          "0 18px 34px -10px rgba(5, 150, 105, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.32)",
      };

  const scrollSurfaceStyle = isDark
    ? {
        backgroundColor: "rgba(7, 15, 20, 0.88)",
        borderColor: "rgba(52, 211, 153, 0.24)",
        color: "#6ee7b7",
        boxShadow:
          "0 14px 30px -12px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      }
    : {
        backgroundColor: "rgba(255, 255, 255, 0.92)",
        borderColor: "rgba(5, 150, 105, 0.24)",
        color: "#047857",
        boxShadow:
          "0 14px 28px -12px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
      };

  const tooltipStyle = isDark
    ? {
        backgroundColor: "rgba(7, 15, 20, 0.95)",
        borderColor: "rgba(52, 211, 153, 0.3)",
        color: "#a7f3d0",
      }
    : {
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        borderColor: "rgba(5, 150, 105, 0.25)",
        color: "#047857",
      };

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex flex-col items-center gap-3">
      {/* WhatsApp Button (Top) */}
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          style={whatsappStyle}
        >
          <span
            aria-hidden="true"
            className="fab-aura pointer-events-none absolute -inset-1 rounded-full"
            style={{
              border: isDark
                ? "1px solid rgba(52, 211, 153, 0.48)"
                : "1px solid rgba(5, 150, 105, 0.38)",
            }}
          />

          <span
            aria-hidden="true"
            className="fab-tooltip pointer-events-none absolute right-14 hidden items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide shadow-lg sm:inline-flex"
            style={tooltipStyle}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            WhatsApp
          </span>

          <MessageCircle
            size={21}
            className="relative stroke-[2.2] transition-transform duration-300 group-hover:scale-110"
          />
        </a>
      )}

      {/* Up / Down Scroll Button with Live Progress Ring (Bottom) */}
      <button
        type="button"
        onClick={handleScrollToggle}
        aria-label={showUp ? "Scroll to top" : "Scroll to bottom"}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="pointer-events-none absolute inset-0 -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={
              isDark
                ? "rgba(52, 211, 153, 0.16)"
                : "rgba(5, 150, 105, 0.16)"
            }
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#fabProgressGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
          <defs>
            <linearGradient
              id="fabProgressGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        <span
          className="flex h-[39px] w-[39px] items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-200 group-hover:border-cyan-400/60"
          style={scrollSurfaceStyle}
        >
          {showUp ? (
            <ArrowUp
              size={16}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          ) : (
            <ArrowDown
              size={16}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          )}
        </span>

        <span
          aria-hidden="true"
          className="fab-tooltip pointer-events-none absolute right-14 hidden items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide shadow-lg sm:inline-flex"
          style={tooltipStyle}
        >
          <span>{showUp ? "Top" : "Bottom"}</span>
          <span className="opacity-65">· {progressPercent}%</span>
        </span>
      </button>

      <style>{`
        @keyframes fabAuraPulse {
          0%, 100% {
            transform: scale(0.96);
            opacity: 0.34;
          }
          50% {
            transform: scale(1.16);
            opacity: 0;
          }
        }
        .fab-aura {
          animation: fabAuraPulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .fab-tooltip {
          opacity: 0;
          transform: translateX(8px);
          transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .group:hover .fab-tooltip,
        .group:focus-visible .fab-tooltip {
          opacity: 1;
          transform: translateX(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .fab-aura,
          .fab-tooltip {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingActions;