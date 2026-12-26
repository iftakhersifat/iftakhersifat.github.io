import React from "react";

const WATERMARKS = [
  { text: 'const build = () => "clean";', className: "left-[5%] top-[19%]" },
  { text: "<FullStack />", className: "right-[7%] top-[27%]" },
  { text: "npm run deploy", className: "bottom-[21%] left-[9%]" },
  { text: "{ status: 200 }", className: "bottom-[14%] right-[8%]" },
];

const DeveloperBackground = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: isDark ? "#050910" : "#e6eef0",
        transform: "translate3d(0, 0, 0)",
      }}
    >
      {/* Top hero spotlight + soft aurora wash */}
      <div
        className="absolute inset-x-0 -top-44 h-[42rem]"
        style={{
          background: isDark
            ? "radial-gradient(65% 60% at 50% 10%, rgba(16, 185, 129, 0.16), rgba(6, 182, 212, 0.06) 45%, transparent 74%)"
            : "radial-gradient(74% 66% at 50% 6%, rgba(5, 150, 105, 0.15), rgba(14, 116, 144, 0.08) 46%, transparent 78%)",
        }}
      />

      {/* Off-center ambient depth orbs */}
      <div
        className="absolute -right-32 top-[26%] h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(6, 182, 212, 0.11) 0%, transparent 68%)"
            : "radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, transparent 72%)",
          transform: "translate3d(0, 0, 0)",
        }}
      />
      <div
        className="absolute -left-32 bottom-[4%] h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(16, 185, 129, 0.13) 0%, transparent 72%)",
          transform: "translate3d(0, 0, 0)",
        }}
      />

      {/* Fine blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(148, 163, 184, 0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.065) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(15, 23, 42, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 78% at 50% 38%, #000 34%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 78% at 50% 38%, #000 34%, transparent 100%)",
        }}
      />

      {/* Crisp intersection dot matrix */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(52, 211, 153, 0.22) 1.05px, transparent 1.05px)"
            : "radial-gradient(rgba(5, 150, 105, 0.24) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 76% 64% at 50% 28%, #000 22%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 64% at 50% 28%, #000 22%, transparent 90%)",
        }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 90% 85% at 50% 40%, transparent 48%, rgba(2, 6, 14, 0.72) 100%)"
            : "radial-gradient(ellipse 92% 86% at 50% 38%, transparent 50%, rgba(148, 163, 184, 0.28) 100%)",
        }}
      />

      {/* Top hairline */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: isDark
            ? "linear-gradient(90deg, transparent 0%, rgba(16, 185, 129, 0.35) 50%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(5, 150, 105, 0.38) 50%, transparent 100%)",
        }}
      />

      {/* Subtle developer watermarks */}
      {WATERMARKS.map(({ text, className }) => (
        <span
          key={text}
          className={`absolute hidden select-none font-mono text-[11px] font-medium tracking-wider sm:block ${className} ${
            isDark ? "text-emerald-200/[0.08]" : "text-slate-900/[0.095]"
          }`}
        >
          {text}
        </span>
      ))}
    </div>
  );
};

export default DeveloperBackground;