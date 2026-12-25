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
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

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
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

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

  const whatsappUrl = `https://wa.me/${developerInfo.whatsappNumber}?text=${encodeURIComponent(
    developerInfo.whatsappMessage
  )}`;

  // Circular progress ring metrics for the bottom scroll button
  const size = 46;
  const strokeWidth = 2;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  const whatsappStyle = isDark
    ? {
        background: "linear-gradient(155deg, #2dd4bf 0%, #0d9488 100%)",
        borderColor: "rgba(153, 246, 228, 0.42)",
        color: "#042f2e",
        boxShadow:
          "0 16px 34px -10px rgba(13, 148, 136, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.42)",
      }
    : {
        background: "linear-gradient(155deg, #0f766e 0%, #115e59 100%)",
        borderColor: "rgba(255, 255, 255, 0.58)",
        color: "#ffffff",
        boxShadow:
          "0 16px 32px -10px rgba(15, 118, 110, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
      };

  const scrollSurfaceStyle = isDark
    ? {
        backgroundColor: "rgba(9, 17, 21, 0.86)",
        borderColor: "rgba(45, 212, 191, 0.22)",
        color: "#5eead4",
        boxShadow:
          "0 12px 28px -10px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.07)",
      }
    : {
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderColor: "rgba(15, 118, 110, 0.2)",
        color: "#0f766e",
        boxShadow:
          "0 12px 26px -10px rgba(15, 23, 42, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.92)",
      };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* WhatsApp Button (Top) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 active:scale-95"
        style={whatsappStyle}
      >
        {/* Soft breathing aura */}
        <span
          className="fab-aura pointer-events-none absolute -inset-1 rounded-full"
          style={{
            border: isDark
              ? "1px solid rgba(45, 212, 191, 0.45)"
              : "1px solid rgba(15, 118, 110, 0.35)",
          }}
        />

        {/* Hover tooltip pill */}
        <span
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
          style={{
            backgroundColor: isDark
              ? "rgba(9, 17, 21, 0.92)"
              : "rgba(255, 255, 255, 0.95)",
            borderColor: isDark
              ? "rgba(45, 212, 191, 0.28)"
              : "rgba(15, 118, 110, 0.24)",
            color: isDark ? "#99f6e4" : "#0f766e",
            transform: "translateX(6px)",
          }}
        >
          WhatsApp
        </span>

        <MessageCircle
          size={21}
          className="relative stroke-[2.2] transition-transform duration-300 group-hover:scale-110"
        />
      </a>

      {/* Up / Down Scroll Button with Live Progress Ring (Bottom) */}
      <button
        type="button"
        onClick={handleScrollToggle}
        aria-label={showUp ? "Scroll to top" : "Scroll to bottom"}
        className="group relative flex h-[46px] w-[46px] items-center justify-center rounded-full transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95"
      >
        {/* SVG Scroll Progress Ring */}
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
                ? "rgba(45, 212, 191, 0.14)"
                : "rgba(15, 118, 110, 0.14)"
            }
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={isDark ? "#2dd4bf" : "#0f766e"}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        {/* Inner Glass Surface */}
        <span
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-200 group-hover:border-teal-400/55"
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

        {/* Hover tooltip pill */}
        <span
          className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
          style={{
            backgroundColor: isDark
              ? "rgba(9, 17, 21, 0.92)"
              : "rgba(255, 255, 255, 0.95)",
            borderColor: isDark
              ? "rgba(45, 212, 191, 0.28)"
              : "rgba(15, 118, 110, 0.24)",
            color: isDark ? "#99f6e4" : "#0f766e",
            transform: "translateX(6px)",
          }}
        >
          {showUp ? "Top" : "Bottom"}
        </span>
      </button>

      <style>{`
        @keyframes fabAuraPulse {
          0%, 100% {
            transform: scale(0.96);
            opacity: 0.28;
          }
          50% {
            transform: scale(1.14);
            opacity: 0;
          }
        }
        .fab-aura {
          animation: fabAuraPulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fab-aura {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingActions;