"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Landmark,
  Cpu,
  Briefcase,
  Clock,
  CheckCircle2,
  Laptop,
  IndianRupee,
} from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { openLeadModal } from "@/components/shared/LeadPopupModal";

const CATEGORIES = [
  { id: "all", label: "All Programs" },
  { id: "iim", label: "IIMs & Management" },
  { id: "iit", label: "IITs & Tech" },
  { id: "global", label: "Global Degrees" },
];

const FALLBACK_PROGRAMS = [
  {
    _id: "fallback-iim",
    category: "iim",
    university: "Top IIMs",
    badge: "Executive Management",
    title: "IIM Executive MBA & Leadership Programs",
    duration: "12 – 24 Months",
    format: "Weekend Live + Campus Immersion",
    highlights: [
      "Designed for mid & senior working professionals",
      "Strategy, Finance, Operations & Digital Leadership",
      "Alumni network & peer learning across industries",
    ],
  },
  {
    _id: "fallback-iit",
    category: "iit",
    university: "Top IITs",
    badge: "Premier Technology",
    title: "IIT AI, Data Science & Executive Tech",
    duration: "6 – 24 Months",
    format: "Online Live + Hands-On Labs",
    highlights: [
      "Curriculum crafted by premier engineering faculty",
      "Applied projects in AI/ML, Cloud & Analytics",
      "Ideal for engineers & tech managers upskilling",
    ],
  },
  {
    _id: "fallback-global",
    category: "global",
    university: "Global Universities",
    badge: "International Degrees",
    title: "Global Online Degrees (UK, US, Europe)",
    duration: "12 – 36 Months",
    format: "100% Online · Flexible Schedule",
    highlights: [
      "Globally recognized MBA, MS & Bachelor degrees",
      "Study from India without relocation or visa costs",
      "International faculty & cross-border networking",
    ],
  },
];

const CATEGORY_META = {
  iim: { icon: Landmark, label: "IIM & Management" },
  iit: { icon: Cpu, label: "IIT & Tech" },
  global: { icon: Globe2, label: "Global Degree" },
};

export default function ExecutiveProgramsSection({ initialPrograms = [] }) {
  const [active, setActive] = useState("all");
  const [mobileIndex, setMobileIndex] = useState(0);

  const sourceList =
    initialPrograms && initialPrograms.length > 0
      ? initialPrograms
      : FALLBACK_PROGRAMS;

  const visiblePrograms =
    active === "all"
      ? sourceList
      : sourceList.filter((p) => p.category === active);

  const safeIndex =
    visiblePrograms.length > 0 ? mobileIndex % visiblePrograms.length : 0;
  const activeProgram = visiblePrograms[safeIndex];

  const handleCategoryChange = (id) => {
    setActive(id);
    setMobileIndex(0);
  };

  const handlePrev = () => {
    setMobileIndex((prev) =>
      visiblePrograms.length > 0
        ? (prev - 1 + visiblePrograms.length) % visiblePrograms.length
        : 0
    );
  };

  const handleNext = () => {
    setMobileIndex((prev) =>
      visiblePrograms.length > 0 ? (prev + 1) % visiblePrograms.length : 0
    );
  };

  const renderProgramCard = (program) => {
    const meta = CATEGORY_META[program.category] || CATEGORY_META.iim;
    const Icon = meta.icon;
    return (
      <div
        key={program._id || program.title}
        className="group bg-white text-navy rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:shadow-lg hover:border-crimson/30 flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 h-full"
      >
        <div>
          {/* Card Top: Logo + Category Pill */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div className="h-12 w-12 rounded-xl bg-crimson-50 text-crimson flex items-center justify-center shrink-0 overflow-hidden p-1.5">
              {program.logo ? (
                <img
                  src={program.logo}
                  alt={program.university}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <Icon className="h-5 w-5" />
              )}
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
              {program.badge || meta.label}
            </span>
          </div>

          {/* Institute & Program Title */}
          {program.university && (
            <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-1">
              {program.university}
            </p>
          )}
          <h3 className="text-lg sm:text-xl font-extrabold text-navy leading-snug mb-4">
            {program.title}
          </h3>

          {/* Structured Meta Pills */}
          <div className="space-y-2 pb-4 mb-4 border-b border-slate-100 text-xs text-slate-600">
            {program.duration && (
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-crimson shrink-0" />
                <span className="font-medium text-navy">
                  {program.duration}
                </span>
              </div>
            )}
            {program.format && (
              <div className="flex items-center gap-2">
                <Laptop className="h-3.5 w-3.5 text-crimson shrink-0" />
                <span>{program.format}</span>
              </div>
            )}
            {program.fee && (
              <div className="flex items-center gap-2">
                <IndianRupee className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span className="font-bold text-navy">{program.fee}</span>
              </div>
            )}
          </div>

          {/* Highlights */}
          {program.highlights && program.highlights.length > 0 && (
            <ul className="space-y-2 mb-6">
              {program.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-600 leading-snug"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Button */}
        {program.link ? (
          <Link
            href={program.link}
            className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors"
          >
            <span>View Program</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={openLeadModal}
            className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  };

  return (
    <SectionWrapper className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
      <div className="container-main">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crimson-50 border border-crimson/15 text-crimson text-xs font-bold uppercase tracking-widest mb-4">
            <Briefcase className="h-3.5 w-3.5" />
            <span>For Working Professionals</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-[1.1] mb-4">
            Premier Executive &amp; Global Degrees
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Accelerate your career without taking a break. Explore executive
            programs from top IIMs, IITs, and international universities built
            for ambitious working professionals.
          </p>

          {/* Filter Segmented Bar (horizontal slider on mobile, centered on sm+) */}
          <div className="mt-7 flex justify-center">
            <div className="flex flex-nowrap sm:inline-flex items-center gap-1.5 max-w-full overflow-x-auto no-scrollbar snap-x snap-mandatory p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 snap-start transition-all cursor-pointer ${
                    active === cat.id
                      ? "bg-crimson text-white shadow-xs"
                      : "text-slate-600 hover:text-navy hover:bg-slate-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: Single Card View (like Format Comparison) */}
        {activeProgram && (
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${active}-${activeProgram._id || activeProgram.title}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {renderProgramCard(activeProgram)}
              </motion.div>
            </AnimatePresence>

            {visiblePrograms.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous program"
                  className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {visiblePrograms.map((p, idx) => (
                    <button
                      key={p._id || p.title || idx}
                      type="button"
                      onClick={() => setMobileIndex(idx)}
                      aria-label={`Show program ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? "w-6 bg-crimson"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next program"
                  className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Desktop: High-Contrast Crisp White Cards Grid */}
        <div
          className={`hidden md:grid gap-6 ${
            visiblePrograms.length === 1
              ? "max-w-lg mx-auto"
              : visiblePrograms.length === 2
              ? "md:grid-cols-2 max-w-4xl mx-auto"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visiblePrograms.map((program) => renderProgramCard(program))}
        </div>

        {/* Footer Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-xs text-slate-500">
            Program availability, eligibility, and fees vary by institute and
            intake.
          </p>
          <span className="hidden sm:inline text-slate-300">&bull;</span>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-crimson hover:text-crimson-dark transition-colors"
          >
            <span>Browse All Courses</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
