import React, { useMemo } from "react";
import {
  Braces,
  Database,
  GitBranch,
  Layers,
  Sliders,
  Terminal,
  Wrench,
} from "lucide-react";

const SKILL_GROUPS = [
  {
    id: "frameworks",
    label: "Frameworks",
    subtitle: "Frontend & Backend",
    accent: "from-emerald-400 via-teal-400 to-cyan-500",
    glow: "from-emerald-500/22 via-teal-400/12 to-cyan-500/15",
    items: [
      { key: "react", name: "React", role: "Frontend Library" },
      { key: "node", name: "Node.js", role: "Runtime Environment" },
      { key: "express", name: "Express", role: "Backend Framework" },
      { key: "tailwind", name: "Tailwind CSS", role: "Utility-First CSS" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    subtitle: "Storage Solutions",
    accent: "from-teal-400 via-emerald-400 to-cyan-400",
    glow: "from-teal-500/22 via-emerald-400/12 to-cyan-500/15",
    items: [
      { key: "mongodb", name: "MongoDB", role: "NoSQL Database" },
      { key: "firebase", name: "Firebase", role: "Auth & Realtime DB" },
      { key: "mysql", name: "MySQL", role: "Relational Database" },
    ],
  },
  {
    id: "development",
    label: "Development",
    subtitle: "Platforms & Tools",
    accent: "from-cyan-400 via-teal-400 to-emerald-500",
    glow: "from-cyan-500/22 via-teal-400/12 to-emerald-500/15",
    items: [
      { key: "vercel", name: "Vercel", role: "Deployment Platform" },
      { key: "vite", name: "Vite", role: "Frontend Build Tool" },
      { key: "postman", name: "Postman", role: "API Testing" },
      { key: "figma", name: "Figma", role: "UI/UX Design" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    subtitle: "Programming & Markup",
    accent: "from-emerald-500 via-cyan-400 to-teal-400",
    glow: "from-emerald-500/22 via-cyan-400/12 to-teal-500/15",
    items: [
      { key: "c", name: "C", role: "Systems Programming" },
      { key: "cpp", name: "C++", role: "OOP & Algorithms" },
      { key: "html", name: "HTML5", role: "Semantic Markup" },
      { key: "css", name: "CSS3", role: "Styling & Motion" },
      { key: "javascript", name: "JavaScript", role: "Web Logic" },
      { key: "python", name: "Python", role: "Scripting & ML" },
    ],
  },
  {
    id: "version-control",
    label: "Version Control",
    subtitle: "Collaboration",
    accent: "from-cyan-500 via-emerald-400 to-teal-400",
    glow: "from-cyan-500/22 via-emerald-400/12 to-teal-500/15",
    items: [
      { key: "git", name: "Git", role: "Distributed VCS" },
      { key: "github", name: "GitHub", role: "Code Hosting" },
    ],
  },
];

const CategoryIcon = ({ id }) => {
  switch (id) {
    case "frameworks":
      return <Layers size={19} className="text-emerald-500" />;
    case "databases":
      return <Database size={19} className="text-cyan-500" />;
    case "development":
      return <Wrench size={19} className="text-teal-500" />;
    case "languages":
      return <Braces size={19} className="text-emerald-500" />;
    case "version-control":
      return <GitBranch size={19} className="text-cyan-500" />;
    default:
      return <Terminal size={19} className="text-emerald-500" />;
  }
};

const TechLogoSvg = ({ skillKey }) => {
  switch (skillKey) {
    case "c":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#3B4998" />
          <path
            d="M44.5 22.8C41.8 19.6 37.8 17.8 33.2 17.8C24.2 17.8 17.5 24.3 17.5 32.5C17.5 40.7 24.2 47.2 33.2 47.2C38 47.2 42.1 45.3 44.8 41.9"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#00599C" />
          <path
            d="M37.5 23.2C35.2 20.1 31.6 18.2 27.4 18.2C19.3 18.2 13.2 24.3 13.2 32.2C13.2 40.1 19.3 46.2 27.4 46.2C31.8 46.2 35.6 44.2 37.9 40.8"
            stroke="#FFFFFF"
            strokeWidth="7.6"
            strokeLinecap="round"
          />
          <path
            d="M43.5 28.5V35.5M40 32H47M53.5 28.5V35.5M50 32H57"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#E44D26" />
          <path d="M16 14H48L45.1 46.4L32 50.2L18.9 46.4L16 14Z" fill="#F16529" />
          <path d="M32 16.7V47.5L42.6 44.5L45.1 16.7H32Z" fill="#E44D26" />
          <path
            d="M22.8 22.8H41.4L40.9 28.2H28.3L28.8 33.8H40.3L39.2 45.1L32 47.1L24.8 45.1L24.3 39.6H29.7L30 42.7L32 43.2L34 42.7L34.4 38.4H24.1L22.8 22.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#1572B6" />
          <path d="M16 14H48L45.1 46.4L32 50.2L18.9 46.4L16 14Z" fill="#33A9DC" />
          <path d="M32 16.7V47.5L42.6 44.5L45.1 16.7H32Z" fill="#1572B6" />
          <path
            d="M22.8 22.8H41.3L40.8 28.2H28.4L28.9 33.5H40.3L39.1 45.1L32 47.1L24.9 45.1L24.4 39.5H29.8L30.1 42.7L32 43.2L33.9 42.7L34.3 38.2H24.1L22.8 22.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#F7DF1E" />
          <text
            x="55"
            y="54"
            textAnchor="end"
            fill="#1E2022"
            fontSize="24"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#1E293B" />
          <path
            d="M31.6 12C23.7 12 24.2 15.4 24.2 15.4V19H31.8V20.1H21.2C17.6 20.1 14.5 22.3 14.5 27.6C14.5 32.9 17.7 35.1 21.1 35.1H24.5V31.5C24.5 27.9 27.6 24.8 31.2 24.8H39.8C43.1 24.8 45.7 22.2 45.7 18.9V15.4C45.7 12.2 43 12 31.6 12Z"
            fill="#3776AB"
          />
          <circle cx="27.2" cy="15.8" r="1.7" fill="#FFFFFF" />
          <path
            d="M32.4 52C40.3 52 39.8 48.6 39.8 48.6V45H32.2V43.9H42.8C46.4 43.9 49.5 41.7 49.5 36.4C49.5 31.1 46.3 28.9 42.9 28.9H39.5V32.5C39.5 36.1 36.4 39.2 32.8 39.2H24.2C20.9 39.2 18.3 41.8 18.3 45.1V48.6C18.3 51.8 21 52 32.4 52Z"
            fill="#FFD43B"
          />
          <circle cx="36.8" cy="48.2" r="1.7" fill="#1E293B" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#0F172A" />
          <circle cx="32" cy="32" r="4.6" fill="#61DAFB" />
          <ellipse cx="32" cy="32" rx="19" ry="7.4" stroke="#61DAFB" strokeWidth="2.8" />
          <ellipse
            cx="32"
            cy="32"
            rx="19"
            ry="7.4"
            transform="rotate(60 32 32)"
            stroke="#61DAFB"
            strokeWidth="2.8"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="19"
            ry="7.4"
            transform="rotate(-60 32 32)"
            stroke="#61DAFB"
            strokeWidth="2.8"
          />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#15231B" />
          <path
            d="M32 12L49.5 22.1V42.3L32 52.4L14.5 42.3V22.1L32 12Z"
            fill="#5FA04E"
            fillOpacity="0.22"
            stroke="#68A063"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <text
            x="32"
            y="37.5"
            textAnchor="middle"
            fill="#8CC84B"
            fontSize="16"
            fontWeight="900"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#18181B" />
          <text
            x="32"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="22"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#0F172A" />
          <path
            d="M32 20C25.3 20 21.1 23.3 19.3 30C21.8 26.7 24.7 25.4 28.2 26.3C30.2 26.8 31.6 28.3 33.2 29.9C35.8 32.6 38.9 35.8 45.6 35.8C52.3 35.8 56.5 32.5 58.3 25.8C55.8 29.1 52.9 30.4 49.4 29.5C47.4 29 46 27.5 44.4 25.9C41.8 23.2 38.7 20 32 20ZM19.3 34.4C12.6 34.4 8.4 37.7 6.6 44.4C9.1 41.1 12 39.8 15.5 40.7C17.5 41.2 18.9 42.7 20.5 44.3C23.1 47 26.2 50.2 32.9 50.2C39.6 50.2 43.8 46.9 45.6 40.2C43.1 43.5 40.2 44.8 36.7 43.9C34.7 43.4 33.3 41.9 31.7 40.3C29.1 37.6 26 34.4 19.3 34.4Z"
            fill="#38BDF8"
            transform="scale(0.76) translate(7.5, 6.5)"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#0D2818" />
          <path
            d="M32.6 11C32.6 11 44 21.8 44 34.8C44 43.9 38.1 49.5 33.3 51.6L32.3 47.6L31.4 51.6C26.6 49.5 20.7 43.9 20.7 34.8C20.7 21.8 32.6 11 32.6 11Z"
            fill="#47A248"
          />
          <path d="M32.4 20V51.8" stroke="#B8E6B8" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#1C1917" />
          <path d="M16 48L22.5 14L33 31.2L16 48Z" fill="#FFCA28" />
          <path d="M16 48L44.5 22.8L48 48L32 56L16 48Z" fill="#FFA000" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#00758F" />
          <ellipse cx="32" cy="20" rx="17" ry="7.2" stroke="#FFFFFF" strokeWidth="3.2" />
          <path
            d="M15 20V44C15 48.2 22.6 51.2 32 51.2C41.4 51.2 49 48.2 49 44V20"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <path
            d="M15 32C15 36.2 22.6 39.2 32 39.2C41.4 39.2 49 36.2 49 32"
            stroke="#7DD3FC"
            strokeWidth="2.8"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#09090B" />
          <path d="M32 14L52.5 49.5H11.5L32 14Z" fill="#FFFFFF" />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#1E1B4B" />
          <path d="M12 17L32 53L52 17L32 22.8L12 17Z" fill="url(#viteIconGrad)" />
          <path d="M36.5 11L27.5 30H34.5L30.5 44.5L45.5 24.5H38L42.5 11H36.5Z" fill="#FFD43B" />
          <defs>
            <linearGradient id="viteIconGrad" x1="12" y1="17" x2="52" y2="53">
              <stop stopColor="#41D1FF" />
              <stop offset="1" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#FF6C37" />
          <circle cx="32" cy="32" r="18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path
            d="M23.5 40.5L40.5 23.5M34.5 23.5H40.5V29.5"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#1E1E1E" />
          <rect x="20" y="12" width="12" height="12" rx="6" fill="#F24E1E" />
          <rect x="32" y="12" width="12" height="12" rx="6" fill="#FF7262" />
          <rect x="20" y="24" width="12" height="12" rx="6" fill="#A259FF" />
          <circle cx="38" cy="30" r="6" fill="#1ABCFE" />
          <path
            d="M20 42C20 38.7 22.7 36 26 36H32V42C32 45.3 29.3 48 26 48C22.7 48 20 45.3 20 42Z"
            fill="#0ACF83"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#F05032" />
          <path
            d="M32 13L51 32L32 51L13 32L32 13Z"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="24" r="3.8" fill="#FFFFFF" />
          <circle cx="32" cy="41" r="3.8" fill="#FFFFFF" />
          <circle cx="40.5" cy="32" r="3.8" fill="#FFFFFF" />
          <path
            d="M32 27.8V37.2M32 27.8L39.5 31.3"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          <rect width="64" height="64" rx="16" fill="#181717" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 13C21.5 13 13 21.5 13 32C13 40.4 18.4 47.5 26 50C27 50.2 27.3 49.6 27.3 49.1V45.8C22.1 46.9 21 43.3 21 43.3C20.1 41.1 18.9 40.5 18.9 40.5C17.2 39.3 19 39.3 19 39.3C20.9 39.4 21.9 41.3 21.9 41.3C23.6 44.2 26.3 43.4 27.4 42.9C27.6 41.7 28.1 40.8 28.6 40.3C24.4 39.8 20 38.2 20 31.1C20 29.1 20.7 27.4 21.9 26.1C21.7 25.6 21.1 23.7 22.1 21.1C22.1 21.1 23.7 20.6 27.3 23C28.8 22.6 30.4 22.4 32 22.4C33.6 22.4 35.2 22.6 36.7 23C40.3 20.6 41.9 21.1 41.9 21.1C42.9 23.7 42.3 25.6 42.1 26.1C43.3 27.4 44 29.1 44 31.1C44 38.2 39.6 39.8 35.4 40.3C36.1 40.9 36.7 42.1 36.7 43.9V49.1C36.7 49.6 37 50.2 38 50C45.6 47.5 51 40.4 51 32C51 21.5 42.5 13 32 13Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    default:
      return <Terminal size={24} className="text-emerald-500" />;
  }
};

const LogoTile = ({ skill, tileIndex }) => (
  <div
    className="group/logo relative"
    style={{ animationDelay: `${tileIndex * 60}ms` }}
  >
    <div
      role="tooltip"
      className="pointer-events-none absolute -top-13 left-1/2 z-30 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-xl border border-emerald-500/40 bg-base-100/95 px-3 py-1.5 text-center opacity-0 shadow-xl ring-1 ring-black/10 backdrop-blur-md transition-all duration-200 group-focus-within/logo:-translate-y-0.5 group-focus-within/logo:opacity-100 group-hover/logo:-translate-y-0.5 group-hover/logo:opacity-100 dark:ring-white/10"
    >
      <p className="font-mono text-[11px] font-extrabold leading-none text-base-content">
        {skill.name}
      </p>
      <p className="mt-1 text-[9.5px] font-semibold leading-none text-emerald-600 dark:text-emerald-400">
        {skill.role}
      </p>
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-emerald-500/40 bg-base-100/95"
      />
    </div>

    <div
      tabIndex={0}
      aria-label={skill.name}
      className="skill-tile-float relative h-14 w-14 overflow-hidden rounded-[17px] shadow-md shadow-black/15 ring-1 ring-inset ring-black/10 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:ring-white/20 sm:h-15 sm:w-15"
    >
      <TechLogoSvg skillKey={skill.key} />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover/logo:translate-x-full"
      />
    </div>
  </div>
);

const Skills = () => {
  const groups = useMemo(() => SKILL_GROUPS, []);

  return (
    <section
      id="skills"
      className="relative mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col justify-center overflow-x-clip px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-600 shadow-2xs dark:text-emerald-400">
          <Sliders size={12} />
          <span>&gt;_ stack.matrix</span>
        </span>

        <h2 className="mt-3 font-mono text-2xl font-black tracking-tight text-base-content sm:text-4xl">
          <span className="bg-gradient-to-r from-base-content via-base-content to-emerald-500 bg-clip-text text-transparent">
            Skills &amp; Technologies
          </span>
        </h2>

        <p className="mt-2 font-mono text-xs text-base-content/65 sm:text-sm">
          // full-stack tools, databases, and languages I ship with
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {groups.map((group, idx) => {
          const spanClass = idx >= 3 ? "lg:col-span-3" : "lg:col-span-2";

          return (
            <article
              key={group.id}
              className={`skill-card-enter group relative flex flex-col justify-between overflow-visible rounded-[28px] border border-base-300/80 bg-base-200/80 p-5 shadow-lg shadow-black/5 ring-1 ring-inset ring-black/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/12 dark:border-emerald-500/20 dark:bg-base-200/80 dark:shadow-black/25 dark:ring-white/10 sm:p-6 ${spanClass}`}
              style={{ animationDelay: `${idx * 90}ms` }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
              >
                <div className="skills-dot-grid absolute inset-0 opacity-45 dark:opacity-35" />
                <div
                  className={`absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br ${group.glow} blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:opacity-100`}
                />
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/80 to-cyan-500/80" />
                <div
                  className={`absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r ${group.accent} opacity-75 transition-all duration-300 group-hover:h-[4px] group-hover:opacity-100`}
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-base-300/80 bg-base-100/90 shadow-inner transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105 dark:border-emerald-500/25 dark:bg-base-100/85">
                    <CategoryIcon id={group.id} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-mono text-base font-extrabold tracking-tight text-base-content sm:text-lg">
                      {group.label}
                    </h3>
                    <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-base-content/60">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-black text-emerald-700 dark:text-emerald-400">
                  {group.items.length}
                </span>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                {group.items.map((skill, tileIndex) => (
                  <LogoTile
                    key={skill.key}
                    skill={skill}
                    tileIndex={tileIndex}
                  />
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <style>{`
        .skills-dot-grid {
          background-image: radial-gradient(currentColor 0.85px, transparent 0.85px);
          background-size: 16px 16px;
          color: rgba(16, 185, 129, 0.16);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.85), transparent 85%);
        }

        @keyframes skillCardEnter {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes skillTileFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .skill-card-enter {
          animation: skillCardEnter 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .skill-tile-float {
          animation: skillTileFloat 4.2s ease-in-out infinite;
        }

        .group\\/logo:hover .skill-tile-float {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-card-enter,
          .skill-tile-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;