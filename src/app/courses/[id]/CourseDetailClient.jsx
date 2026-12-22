"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  IndianRupee,
  BookOpen,
  ChevronRight,
  Briefcase,
  Layers,
  Clock,
  Laptop,
  ShieldCheck,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CollegeCard from "@/components/shared/CollegeCard";
import CourseCounsellingForm from "@/components/shared/CourseCounsellingForm";
import CourseHeroArtifact from "@/components/shared/CourseHeroArtifact";

export default function CourseDetailClient({
  initialCourse,
  initialColleges = [],
}) {
  const [course] = useState(initialCourse);
  const modeOfEducation = course.modeOfEducation || "Online";
  const [allColleges] = useState(initialColleges);
  const [activeSection, setActiveSection] = useState("overview");

  const courseKeys = useMemo(() => {
    const raw = [
      course.id,
      course.slug,
      course.shortName,
      course.name,
      course.shortName?.replace(/[^a-zA-Z0-9]/g, ""),
      course.id?.replace(/[^a-zA-Z0-9]/g, ""),
    ]
      .filter(Boolean)
      .map((k) => String(k).toLowerCase().trim());
    return Array.from(new Set(raw));
  }, [course.id, course.slug, course.shortName, course.name]);

  const topColleges = useMemo(() => {
    const seen = new Set();
    const matched = [];

    const addCollege = (college) => {
      if (!college) return;
      const key = college.id || college._id;
      if (seen.has(key)) return;
      seen.add(key);
      matched.push(college);
    };

    // 1. Curated top colleges first
    (course.topColleges || []).forEach((cid) => {
      const fromDb = allColleges.find(
        (c) =>
          c.id === cid ||
          c.id?.toLowerCase() === cid?.toLowerCase() ||
          c._id === cid
      );
      addCollege(fromDb);
    });

    // 2. All other colleges offering this course (via coursesOffered or fees)
    allColleges.forEach((college) => {
      const offersInList = (college.coursesOffered || []).some((co) => {
        const norm = String(co).toLowerCase().trim();
        const stripped = norm.replace(/[^a-zA-Z0-9]/g, "");
        return courseKeys.includes(norm) || courseKeys.includes(stripped);
      });

      const offersInFees = college.fees
        ? Object.keys(college.fees).some((fk) => {
            const norm = String(fk).toLowerCase().trim();
            const stripped = norm.replace(/[^a-zA-Z0-9]/g, "");
            return courseKeys.includes(norm) || courseKeys.includes(stripped);
          })
        : false;

      if (offersInList || offersInFees) {
        addCollege(college);
      }
    });

    return matched;
  }, [allColleges, course.topColleges, courseKeys]);

  const sections = useMemo(() => {
    const base = [
      { id: "overview", label: "Overview" },
      { id: "online-details", label: "Online Degree Details" },
      { id: "subjects-specializations", label: "Subjects & Specializations" },
      { id: "careers", label: "Career Paths" },
    ];
    if (topColleges.length > 0) {
      base.push({ id: "top-colleges", label: "Top Colleges" });
    }
    return base;
  }, [topColleges.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-100">
          <div className="container-main py-3">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500"
            >
              <Link href="/" className="hover:text-navy transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                href="/courses"
                className="hover:text-navy transition-colors"
              >
                Courses
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-navy font-semibold">
                {course.shortName}
              </span>
            </nav>
          </div>
        </div>

        {/* Dynamic Course Hero Artifact */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="container-main py-6 sm:py-8">
            <CourseHeroArtifact course={course} />
          </div>
        </div>

        {/* Course Header Info (Clean White Band Below Image) */}
        <div className="bg-white border-b border-slate-200">
          <div className="container-main py-6 sm:py-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                      course.level === "UG"
                        ? "bg-blue-50 text-blue-700 border-blue-200"
                        : "bg-purple-50 text-purple-700 border-purple-200"
                    }`}
                  >
                    {course.level === "UG"
                      ? "Undergraduate Degree"
                      : "Postgraduate Degree"}
                  </span>
                  {course.duration && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
                      {course.duration}
                    </span>
                  )}
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700">
                    Mode of Education: {modeOfEducation}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                  {course.name}
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full sm:w-auto">
                <Button
                  asChild
                  className="bg-crimson hover:bg-crimson-dark text-white font-bold px-5 h-10 text-xs sm:text-sm rounded-xl shadow-xs transition-all active:scale-98"
                >
                  <Link href="/compare">Compare Colleges</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="font-semibold px-4 h-10 text-xs sm:text-sm rounded-xl border-slate-300 text-navy hover:bg-slate-50 active:scale-98"
                >
                  <Link href="/course-finder">Get Free Counselling</Link>
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-6 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  <IndianRupee className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Est. Avg Fees</p>
                  <p className="text-sm font-semibold text-navy">
                    {course.avgFees
                      ? `${(course.avgFees / 100000).toFixed(1)} Lakhs*`
                      : "On Enquiry"}
                  </p>
                  {course.avgFees ? (
                    <p className="text-[10px] text-slate-400 leading-tight">
                      *Varies by college
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Duration</p>
                  <p className="text-sm font-semibold text-navy">
                    {course.duration || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <Laptop className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Mode of Education</p>
                  <p className="text-sm font-semibold text-navy">
                    {modeOfEducation}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  <BookOpen className="h-4 w-4 text-crimson" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Core Subjects</p>
                  <p className="text-sm font-semibold text-navy">
                    {course.subjects?.length || 0} Subjects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Section Navigation */}
        <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="container-main">
            <nav
              aria-label="Course sections"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2.5"
            >
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`text-xs sm:text-sm font-semibold whitespace-nowrap px-4 py-2 rounded-lg transition-all cursor-pointer shrink-0 ${
                      isActive
                        ? "bg-crimson text-white shadow-xs"
                        : "text-slate-600 hover:text-navy hover:bg-slate-100"
                    }`}
                  >
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Scrollable Details + Sticky Right Counselling Form */}
        <div className="container-main py-8 sm:py-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-8 min-w-0">
          {/* Overview */}
          <section id="overview" className="scroll-mt-32">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-navy mb-2">
                Overview — About {course.shortName}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md mb-3">
                <Laptop className="h-3.5 w-3.5" />
                Mode of Education: {modeOfEducation}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {course.description}
              </p>

              {course.highlights && course.highlights.length > 0 && (
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-navy mb-3">
                    Key Program Highlights
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Online Degree Details (Admin-managed) */}
          <section id="online-details" className="scroll-mt-32">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-crimson shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-navy leading-tight">
                      Online Degree Details
                    </h2>
                    <p className="text-xs text-slate-500">
                      Key academic structure, eligibility &amp; flexibility overview
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF7F7] border border-rose-200/70 text-[11px] font-bold text-crimson">
                  {course.level === "UG" ? "Undergraduate (UG)" : "Postgraduate (PG)"}
                </span>
              </div>

              {/* Compact Quick-Fact Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] p-4 text-white">
                <div className="flex items-center gap-3 px-2 py-1">
                  <div className="h-9 w-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center text-rose-200 shrink-0">
                    <Laptop className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200/80">
                      Mode of Education
                    </p>
                    <p className="text-sm font-bold text-white truncate">
                      {modeOfEducation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-2 py-1 sm:border-x sm:border-white/15">
                  <div className="h-9 w-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center text-rose-200 shrink-0">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200/80">
                      Program Structure
                    </p>
                    <p className="text-sm font-bold text-white truncate">
                      {course.semesters || course.duration || "Semester-based"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-2 py-1">
                  <div className="h-9 w-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center text-emerald-300 shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200/80">
                      Duration
                    </p>
                    <p className="text-sm font-bold text-white truncate">
                      {course.duration || "Flexible"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Eligibility Feature Banner (Full Width) */}
              <div className="rounded-2xl bg-[#FAF7F7] border border-rose-200/80 border-l-4 border-l-crimson p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-crimson text-white flex items-center justify-center shrink-0">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-crimson">
                      Eligibility Criteria
                    </p>
                    {course.level === "UG" && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-white border border-rose-200 text-[10px] font-semibold text-navy">
                          10+2 (Class 12)
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">OR</span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-rose-200 text-[10px] font-semibold text-navy">
                          3-Year Diploma (State Tech. University)
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-navy leading-relaxed">
                    {course.eligibility ||
                      (course.level === "PG"
                        ? "Graduation degree from a recognized university."
                        : "10+2 (Class 12) pass from a recognized board, OR a 3-year Diploma passed from a State Technical University / Board of Technical Education.")}
                  </p>
                </div>
              </div>

              {/* Balanced 2-Column Academic Cards */}
              {(() => {
                const detailCards = [
                  {
                    label: "Approvals & Accreditation",
                    value:
                      course.accreditation ||
                      "UGC-DEB entitled partner universities (check individual university page)",
                    icon: ShieldCheck,
                  },
                  {
                    label: "Learning Format",
                    value:
                      course.learningFormat ||
                      "Live weekend sessions + recorded LMS lectures",
                    icon: BookOpen,
                  },
                  {
                    label: "Examination Mode",
                    value: course.examMode || "Online proctored exams",
                    icon: CheckCircle2,
                  },
                  ...(course.emiInfo
                    ? [
                        {
                          label: "EMI & Financing",
                          value: course.emiInfo,
                          icon: IndianRupee,
                        },
                      ]
                    : []),
                  ...(course.avgSalary
                    ? [
                        {
                          label: "Career Outlook",
                          value: course.avgSalary,
                          icon: Briefcase,
                        },
                      ]
                    : []),
                ];
                const isOdd = detailCards.length % 2 === 1;
                return (
                  <div className="grid sm:grid-cols-2 gap-3.5 items-stretch">
                    {detailCards.map((row, idx) => {
                      const Icon = row.icon;
                      const spanFull = isOdd && idx === detailCards.length - 1;
                      return (
                        <div
                          key={row.label}
                          className={`p-4 rounded-2xl bg-slate-50/60 border border-slate-200/80 hover:bg-white hover:border-crimson/30 transition-all flex items-start gap-3.5 h-full ${
                            spanFull ? "sm:col-span-2" : ""
                          }`}
                        >
                          <div className="h-9 w-9 rounded-xl bg-white border border-rose-100 text-crimson flex items-center justify-center shrink-0">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              {row.label}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-navy mt-1 leading-relaxed">
                              {row.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {course.admissionProcess && course.admissionProcess.length > 0 && (
                <div className="pt-6 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-navy">
                        Admission Process
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Step-by-step online enrolment journey from eligibility check to LMS access.
                      </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200/70 text-[11px] font-bold text-crimson">
                      {course.admissionProcess.length} Steps
                    </span>
                  </div>

                  <ol className="relative space-y-3 before:content-[''] before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-crimson/50 before:via-rose-200 before:to-slate-200">
                    {course.admissionProcess.map((step, idx) => (
                      <li
                        key={step}
                        className="relative flex items-start gap-4 group"
                      >
                        <span className="relative z-10 h-10 w-10 rounded-2xl bg-gradient-to-br from-crimson to-[#6D1414] text-white text-xs font-extrabold flex items-center justify-center shrink-0 shadow-sm shadow-crimson/20 ring-4 ring-white transition-transform duration-200 group-hover:scale-105">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex-1 rounded-2xl border border-slate-200/80 bg-[#FAF8F8] group-hover:bg-white group-hover:border-crimson/30 group-hover:shadow-sm transition-all px-4 py-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-crimson mb-0.5">
                            Step {idx + 1}
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-navy leading-relaxed">
                            {step}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>

          {/* Subjects & Specializations */}
          <section
            id="subjects-specializations"
            className="scroll-mt-32 grid md:grid-cols-2 gap-6"
          >
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5 text-crimson" />
                <h2 className="text-lg font-bold text-navy">Key Subjects</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(course.subjects || []).length > 0 ? (
                  course.subjects.map((subject) => (
                    <Badge
                      key={subject}
                      variant="secondary"
                      className="text-xs px-3 py-1"
                    >
                      {subject}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    Detailed syllabus available on enquiry.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="h-5 w-5 text-crimson" />
                <h2 className="text-lg font-bold text-navy">Specializations</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(course.specializations || []).length > 0 ? (
                  course.specializations.map((spec) => (
                    <Badge
                      key={spec}
                      variant="outline"
                      className="text-xs px-3 py-1 border-slate-200 text-slate-700"
                    >
                      {spec}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    Multiple specializations available depending on the
                    university.
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Career Paths */}
          <section id="careers" className="scroll-mt-32">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="h-5 w-5 text-crimson" />
                <h2 className="text-lg sm:text-xl font-bold text-navy">
                  Career Paths
                </h2>
              </div>
              {(course.careers || []).length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {course.careers.map((career) => (
                    <div
                      key={career}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-sm font-medium text-navy"
                    >
                      <ChevronRight className="h-4 w-4 text-crimson shrink-0" />
                      <span>{career}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Graduates can explore roles across management, consulting,
                  operations, and analytics.
                </p>
              )}
            </div>
          </section>

          {/* Top Colleges */}
          {topColleges.length > 0 && (
            <section id="top-colleges" className="scroll-mt-32">
              <h2 className="text-lg sm:text-xl font-bold text-navy mb-5">
                Top Colleges for {course.shortName}
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {topColleges.map((college) => {
                  const matchedEntry = college.fees
                    ? Object.entries(college.fees).find(([k]) => {
                        const norm = String(k).toLowerCase().trim();
                        const stripped = norm.replace(/[^a-zA-Z0-9]/g, "");
                        return (
                          courseKeys.includes(norm) ||
                          courseKeys.includes(stripped)
                        );
                      })
                    : null;
                  const courseFee = matchedEntry ? matchedEntry[1] : null;

                  return (
                    <CollegeCard
                      key={college.id}
                      college={college}
                      courseFee={courseFee}
                      courseFeeLabel={`${course.shortName} Fee`}
                    />
                  );
                })}
              </div>
            </section>
          )}
            </div>

            {/* Right Sticky Free Counselling Form */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32">
              <CourseCounsellingForm
                courseName={course.shortName || course.name}
              />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
