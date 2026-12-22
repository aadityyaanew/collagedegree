"use client";

import Link from "next/link";
import { Clock, IndianRupee, ArrowRight, Briefcase } from "lucide-react";
import { getCourseTheme } from "@/components/shared/CourseHeroArtifact";

export default function CourseCard({ course }) {
  const isUG = course.level === "UG";
  const modeOfEducation = course.modeOfEducation || "Online";
  const theme = getCourseTheme(course);
  const { Icon } = theme;

  return (
    <Link href={`/courses/${course.id}`} className="group block h-full">
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-crimson/30 hover:-translate-y-1 h-full flex flex-col justify-between">
        <div>
          {/* Branded Course Artifact Header */}
          <div className="h-32 sm:h-36 relative overflow-hidden bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] p-3.5 flex flex-col justify-between">
            {/* Subtle dot grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />

            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${theme.accentGlow} blur-2xl transition-transform duration-500 group-hover:scale-125`}
            />

            {/* Watermark code */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 right-2 select-none font-black tracking-tighter text-white/[0.06] leading-none text-6xl"
            >
              {theme.displayCode}
            </div>

            {/* Top Badges */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-xs ${
                  isUG
                    ? "bg-white/15 border-white/25 text-white"
                    : "bg-rose-400/20 border-rose-200/30 text-rose-100"
                }`}
              >
                {course.level} Degree
              </span>

              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-300/30 text-emerald-100">
                {modeOfEducation}
              </span>
            </div>

            {/* Center Course Identity */}
            <div className="relative z-10 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-rose-200/80 truncate">
                  {theme.discipline}
                </p>
                <p className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight mt-0.5">
                  {theme.displayCode}
                </p>
              </div>
              <div className="h-9 w-9 rounded-xl bg-white/12 border border-white/20 backdrop-blur-xs flex items-center justify-center text-rose-100 shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 className="text-sm sm:text-base font-bold text-navy leading-snug group-hover:text-crimson transition-colors line-clamp-1">
                {course.shortName || course.name}
              </h3>
              {course.duration && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-full shrink-0">
                  <Clock className="h-2.5 w-2.5 text-slate-400" />
                  {course.duration}
                </span>
              )}
            </div>

            <p className="text-[11px] font-semibold text-emerald-700 mb-2">
              Mode of Education: {modeOfEducation}
            </p>

            <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
              {course.description}
            </p>

            {/* Careers Pill Preview */}
            {course.careers && course.careers.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {course.careers.slice(0, 2).map((career) => (
                  <span
                    key={career}
                    className="inline-flex items-center gap-1 text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                  >
                    <Briefcase className="h-2.5 w-2.5 text-slate-400" />
                    {career}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 mb-2.5">
            <div className="text-[11px] font-medium text-slate-500">
              Est. Avg Tuition
            </div>
            <div className="flex items-center gap-1 font-bold text-navy text-xs">
              <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
              {course.avgFees ? (course.avgFees / 100000).toFixed(1) + " L" : "Affordable"}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-crimson group-hover:text-crimson-dark pt-0.5">
            <span>Syllabus &amp; Colleges</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
