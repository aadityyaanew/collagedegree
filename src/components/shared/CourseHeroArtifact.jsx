"use client";

import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  Code2,
  Cpu,
  GraduationCap,
  Landmark,
  Layers,
  Newspaper,
  Sigma,
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

const COURSE_THEMES = {
  bba: {
    displayCode: "BBA",
    discipline: "Management & Business",
    tagline: "Core foundations in marketing, finance, HR & leadership.",
    Icon: Briefcase,
    accentGlow: "from-rose-500/30 via-crimson/20 to-transparent",
  },
  mba: {
    displayCode: "MBA",
    discipline: "Executive & Leadership",
    tagline: "Strategic management built for ambitious working professionals.",
    Icon: TrendingUp,
    accentGlow: "from-rose-400/30 via-amber-500/15 to-transparent",
  },
  "executive-mba": {
    displayCode: "EMBA",
    discipline: "Senior Leadership",
    tagline: "Accelerated strategy & P&L leadership without a career break.",
    Icon: Award,
    accentGlow: "from-amber-400/25 via-rose-500/20 to-transparent",
  },
  "bachelor-of-computer-applications": {
    displayCode: "BCA",
    discipline: "Information Technology",
    tagline: "Programming, databases, cloud & modern software engineering.",
    Icon: Code2,
    accentGlow: "from-cyan-400/25 via-rose-500/20 to-transparent",
  },
  "master-of-computer-applications": {
    displayCode: "MCA",
    discipline: "Advanced Computing",
    tagline: "Postgraduate mastery in AI/ML, cloud systems & architecture.",
    Icon: Cpu,
    accentGlow: "from-sky-400/25 via-rose-500/20 to-transparent",
  },
  "bachelor-of-commerce": {
    displayCode: "B.Com",
    discipline: "Commerce & Accounting",
    tagline: "Financial accounting, taxation, law & corporate banking.",
    Icon: Calculator,
    accentGlow: "from-emerald-400/25 via-rose-500/20 to-transparent",
  },
  "master-of-commerce": {
    displayCode: "M.Com",
    discipline: "Advanced Finance & Tax",
    tagline: "Accounting standards, corporate finance & financial markets.",
    Icon: Landmark,
    accentGlow: "from-emerald-300/25 via-rose-500/20 to-transparent",
  },
  "bachelor-of-arts": {
    displayCode: "BA",
    discipline: "Humanities & Social Sciences",
    tagline: "Critical thinking, policy, languages & civil services readiness.",
    Icon: BookOpen,
    accentGlow: "from-rose-400/25 via-indigo-400/20 to-transparent",
  },
  "master-of-arts": {
    displayCode: "MA",
    discipline: "Postgraduate Humanities",
    tagline: "Research depth across social sciences, literature & policy.",
    Icon: GraduationCap,
    accentGlow: "from-purple-400/25 via-rose-500/20 to-transparent",
  },
  "msc-data-science": {
    displayCode: "MSc DS",
    discipline: "Data Science & Analytics",
    tagline: "Statistics, machine learning, Python & real-world analytics.",
    Icon: BarChart3,
    accentGlow: "from-teal-400/25 via-rose-500/20 to-transparent",
  },
  "msc-mathematics": {
    displayCode: "MSc Math",
    discipline: "Pure & Applied Mathematics",
    tagline: "Algebra, analysis, optimisation & quantitative modelling.",
    Icon: Sigma,
    accentGlow: "from-indigo-400/25 via-rose-500/20 to-transparent",
  },
  "master-of-arts-in-journalism-mass-communication": {
    displayCode: "MA JMC",
    discipline: "Media & Communication",
    tagline: "Digital journalism, PR, corporate comms & storytelling.",
    Icon: Newspaper,
    accentGlow: "from-amber-400/25 via-rose-500/20 to-transparent",
  },
};

export function getCourseTheme(course) {
  const key = String(course.slug || course.id || "").toLowerCase();
  if (COURSE_THEMES[key]) return COURSE_THEMES[key];

  return {
    displayCode: course.shortName || course.name?.split(" ").slice(0, 2).join(" ") || "DEGREE",
    discipline: course.level === "UG" ? "Undergraduate Programme" : "Postgraduate Programme",
    tagline: "Flexible, career-focused online degree from recognised universities.",
    Icon: GraduationCap,
    accentGlow: "from-rose-500/30 via-crimson/20 to-transparent",
  };
}

export default function CourseHeroArtifact({ course }) {
  const theme = getCourseTheme(course);
  const { Icon } = theme;
  const specCount = Array.isArray(course.specializations)
    ? course.specializations.length
    : 0;
  const mode = course.modeOfEducation || "Online";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] border border-white/10 shadow-xl shadow-navy/15">
      {/* Subtle architectural dot-grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gradient-to-br ${theme.accentGlow} blur-3xl`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-rose-600/20 blur-3xl"
      />

      {/* Oversized watermark monogram in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-6 select-none font-black tracking-tighter text-white/[0.04] leading-none text-[8rem] sm:text-[11rem] lg:text-[13rem]"
      >
        {theme.displayCode}
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
        {/* Left: Typographic Course Identity */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-100">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-300" />
              {course.level === "UG" ? "Undergraduate" : "Postgraduate"} • {mode}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">
              {theme.discipline}
            </span>
          </div>

          <div>
            <p className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
              Online{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-white to-rose-100">
                {theme.displayCode}
              </span>
            </p>
            <p className="mt-2 text-base sm:text-lg font-semibold text-rose-100/90 leading-snug max-w-xl">
              {course.name}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-white/70 max-w-lg leading-relaxed">
            {theme.tagline}
          </p>

          {/* Fact Chips */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {course.duration && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                <Clock className="h-3.5 w-3.5 text-rose-200" />
                {course.duration}
              </span>
            )}
            {course.semesters && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5 text-xs font-semibold text-white">
                <Layers className="h-3.5 w-3.5 text-rose-200" />
                {course.semesters}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-300/25 px-3 py-1.5 text-xs font-semibold text-emerald-100">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
              {course.level === "UG"
                ? "10+2 or 3-Yr Diploma Eligible"
                : "UGC-DEB Framework"}
            </span>
          </div>
        </div>

        {/* Right: Geometric Emblem & Live Course Cards */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
            {/* Concentric orbital rings */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-11 rounded-full border border-dashed border-rose-200/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[4.5rem] rounded-full bg-gradient-to-br from-crimson/40 to-navy/60 border border-white/15 backdrop-blur-md shadow-2xl"
            />

            {/* Center Emblem */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              <div className="h-14 w-14 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center text-white shadow-lg mb-2.5">
                <Icon className="h-7 w-7 text-rose-100" />
              </div>
              <span className="text-lg font-black tracking-wide text-white leading-none">
                {theme.displayCode}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-rose-200/80">
                {course.level} Degree
              </span>
            </div>

            {/* Floating Stat Card — Top Right */}
            <div className="absolute top-3 right-0 sm:-right-2 z-20 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md px-3.5 py-2.5 shadow-lg">
              <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200/80">
                Specialisations
              </p>
              <p className="text-sm font-extrabold text-white mt-0.5">
                {specCount > 0 ? `${specCount}+ Tracks` : "Core Track"}
              </p>
            </div>

            {/* Floating Stat Card — Bottom Left */}
            <div className="absolute bottom-4 left-0 sm:-left-2 z-20 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md px-3.5 py-2.5 shadow-lg flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-rose-500/30 border border-rose-300/30 flex items-center justify-center text-rose-100 shrink-0">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200/80">
                  Learning Mode
                </p>
                <p className="text-xs font-extrabold text-white">
                  {mode} &amp; Flexible
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
