"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Calendar,
  Award,
  TrendingUp,
  IndianRupee,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCounsellingForm from "@/components/shared/CourseCounsellingForm";
import { formatFees, formatPackage } from "@/lib/formatters";

function Trophy(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "courses-fees", label: "Courses & Fees" },
  { id: "placements", label: "Placements" },
  { id: "rankings", label: "Rankings" },
];

export default function CollegeDetailClient({ initialCollege }) {
  const [college] = useState(initialCollege);
  const [activeSection, setActiveSection] = useState("overview");

  const hasNirf = Boolean(college.nirfRanking);
  const hasNaac = Boolean(college.naacGrade && String(college.naacGrade).trim());
  const avgPkgDisplay = formatPackage(college.avgPackage);
  const highestPkgDisplay = formatPackage(college.highestPackage);
  const hasAvgPackage = Boolean(college.avgPackage && avgPkgDisplay && avgPkgDisplay !== "N/A");
  const hasHighestPackage = Boolean(college.highestPackage && highestPkgDisplay && highestPkgDisplay !== "N/A");
  const validRecruiters = Array.isArray(college.topRecruiters)
    ? college.topRecruiters.filter((r) => Boolean(String(r || "").trim()))
    : [];
  const hasRecruiters = validRecruiters.length > 0;
  const hasPlacementsSection = hasAvgPackage || hasHighestPackage || hasRecruiters;
  const hasRankingsSection = hasNirf || hasNaac;

  const quickStats = [
    hasNirf && {
      label: "NIRF Rank",
      value: `#${college.nirfRanking}`,
      icon: Trophy,
      color: "text-amber-600",
    },
    hasAvgPackage && {
      label: "Avg Package",
      value: avgPkgDisplay,
      icon: IndianRupee,
      color: "text-emerald-600",
    },
    hasHighestPackage && {
      label: "Highest Pkg",
      value: highestPkgDisplay,
      icon: TrendingUp,
      color: "text-blue-600",
    },
  ].filter(Boolean);

  const highlightItems = [
    college.established && { label: "Established", value: college.established },
    hasNaac && { label: "NAAC Grade", value: college.naacGrade },
    hasNirf && { label: "NIRF Ranking", value: `#${college.nirfRanking}` },
    college.type && { label: "Type", value: college.type },
  ].filter(Boolean);

  const visibleSections = SECTIONS.filter((s) => {
    if (s.id === "placements") return hasPlacementsSection;
    if (s.id === "rankings") return hasRankingsSection;
    return true;
  });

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

    visibleSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasPlacementsSection, hasRankingsSection]); // eslint-disable-line react-hooks/exhaustive-deps

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const typeColors = {
    IIT: "bg-amber-50 text-amber-700 border-amber-200",
    NIT: "bg-blue-50 text-blue-700 border-blue-200",
    Private: "bg-purple-50 text-purple-700 border-purple-200",
    Deemed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    State: "bg-cyan-50 text-cyan-700 border-cyan-200",
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pb-20 lg:pb-0">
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
                href="/colleges"
                className="hover:text-navy transition-colors"
              >
                Colleges
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-navy font-semibold">
                {college.shortName}
              </span>
            </nav>
          </div>
        </div>

        {/* Framed Campus Hero Image */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="container-main py-6 sm:py-8">
            <div className="relative max-w-2xl sm:max-w-3xl mx-auto">
              {/* Decorative Offset Corner Accents */}
              <div className="hidden sm:block absolute -top-2.5 -right-2.5 w-32 h-24 rounded-3xl bg-navy pointer-events-none" />
              <div className="hidden sm:block absolute -bottom-2.5 -left-2.5 w-36 h-24 rounded-3xl bg-crimson pointer-events-none" />

              <div className="relative z-10 overflow-hidden rounded-3xl shadow-md bg-white">
                <Image
                  src={college.campus || "/campus-placeholder.jpg"}
                  alt={`${college.name} Campus`}
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* College Header Info (Clean White Band Below Image) */}
        <div className="bg-white border-b border-slate-200">
          <div className="container-main py-6 sm:py-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`inline-flex px-2.5 py-0.5 text-xs font-bold rounded-md border ${
                      typeColors[college.type] ||
                      "bg-slate-100 text-navy border-slate-200"
                    }`}
                  >
                    {college.type}
                  </span>
                  {college.nirfRanking && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                      <Award className="h-3.5 w-3.5 text-amber-600" />
                      NIRF #{college.nirfRanking}
                    </span>
                  )}
                  {college.naacGrade && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                      NAAC {college.naacGrade}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                  {college.name}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 mt-3">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-crimson" />
                    {college.location?.city || "Online"},{" "}
                    {college.location?.state || "India"}
                  </span>
                  {college.established && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      Est. {college.established}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full sm:w-auto">
                <Button
                  asChild
                  className="bg-crimson hover:bg-crimson-dark text-white font-bold px-5 h-10 text-xs sm:text-sm rounded-xl shadow-xs transition-all active:scale-98"
                >
                  <Link href={`/compare?c1=${college.id}`}>
                    Compare This College
                  </Link>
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

            {/* Quick Stats (only show stats filled by admin) */}
            {quickStats.length > 0 && (
              <div className={`grid grid-cols-2 ${quickStats.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-4 sm:gap-6 mt-6 pt-6 border-t border-slate-100`}>
                {quickStats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="text-sm font-semibold text-navy">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Section Navigation */}
        <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="container-main">
            <nav
              aria-label="College sections"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2.5"
            >
              {visibleSections.map((section) => {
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
          {/* Overview Section */}
          <section id="overview" className="scroll-mt-32 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-navy mb-3">
                Overview — About {college.shortName}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {college.about ||
                  `${college.name} is a leading higher education institution offering accredited programs with modern campus infrastructure, strong placement track records, and distinguished faculty.`}
              </p>
            </div>

            {highlightItems.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
                <h3 className="text-base font-bold text-navy mb-4">
                  Key Highlights
                </h3>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1">
                  {highlightItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                    >
                      <span className="text-sm text-slate-500">{item.label}</span>
                      <span className="text-sm font-semibold text-navy">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Courses & Fees Section */}
          <section id="courses-fees" className="scroll-mt-32 space-y-6">
            {Array.isArray(college.onlinePrograms) && college.onlinePrograms.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-navy">
                      Online (OL) Programmes Listed
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      {college.onlinePrograms.length} online degree programme
                      {college.onlinePrograms.length === 1 ? "" : "s"} listed for{" "}
                      {college.shortName || college.name}.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
                    Online (OL)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {college.onlinePrograms.map((prog, idx) => {
                    const isUG = String(prog.level || "").toUpperCase() === "UG";
                    return (
                      <div
                        key={`${prog.name}-${prog.level}-${idx}`}
                        className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/85 bg-slate-50/50 hover:bg-white hover:border-crimson/30 transition-colors p-3.5"
                      >
                        <p className="text-xs sm:text-sm font-semibold text-navy leading-snug">
                          {prog.name}
                        </p>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                            isUG
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-rose-50 text-crimson border-rose-200"
                          }`}
                        >
                          {prog.level || "OL"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100">
                <h2 className="text-lg sm:text-xl font-bold text-navy">
                  Courses &amp; Fees
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Estimated total program fees for {college.shortName}.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Course
                      </th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase">
                        Total Fees
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.fees && Object.keys(college.fees).length > 0 ? (
                      Object.entries(college.fees).map(([course, fee]) => (
                        <tr
                          key={course}
                          className="border-b border-slate-100 last:border-0"
                        >
                          <td className="px-6 py-4 font-medium text-navy capitalize">
                            {course === "btech"
                              ? "B.Tech"
                              : course === "mtech"
                              ? "M.Tech"
                              : course.toUpperCase()}
                          </td>
                          <td className="px-6 py-4 text-right font-semibold text-slate-700">
                            {formatFees(fee)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={2}
                          className="px-6 py-8 text-center text-slate-500"
                        >
                          Fee details available on enquiry. Contact our
                          counselling team for fee structures &amp; scholarship
                          assistance.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Placements Section (only show when admin has filled placement data) */}
          {hasPlacementsSection && (
            <section id="placements" className="scroll-mt-32 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
                <h2 className="text-lg sm:text-xl font-bold text-navy mb-5">
                  Placements
                </h2>
                {(hasAvgPackage || hasHighestPackage) && (
                  <div className={`grid ${hasAvgPackage && hasHighestPackage ? "sm:grid-cols-2" : "sm:grid-cols-1"} gap-4 ${hasRecruiters ? "mb-6" : ""}`}>
                    {[
                      hasAvgPackage && {
                        label: "Average Package",
                        value: avgPkgDisplay,
                      },
                      hasHighestPackage && {
                        label: "Highest Package",
                        value: highestPkgDisplay,
                      },
                    ]
                      .filter(Boolean)
                      .map((stat) => (
                        <div
                          key={stat.label}
                          className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 text-center"
                        >
                          <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                          <p className="text-2xl font-bold text-navy">{stat.value}</p>
                        </div>
                      ))}
                  </div>
                )}

                {hasRecruiters && (
                  <>
                    <h3 className="text-sm font-bold text-navy mb-3">
                      Top Recruiters
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {validRecruiters.map((recruiter) => (
                        <div
                          key={recruiter}
                          className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-navy font-medium"
                        >
                          {recruiter}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </section>
          )}

          {/* Rankings Section (only show when admin has filled ranking/accreditation data) */}
          {hasRankingsSection && (
            <section id="rankings" className="scroll-mt-32">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
                <h2 className="text-lg sm:text-xl font-bold text-navy mb-4">
                  Rankings &amp; Accreditations
                </h2>
                <div className="divide-y divide-slate-100">
                  {hasNirf && (
                    <div className="flex items-center justify-between py-3.5">
                      <span className="text-sm text-slate-600">NIRF Ranking</span>
                      <span className="text-lg font-bold text-navy">
                        #{college.nirfRanking}
                      </span>
                    </div>
                  )}
                  {hasNaac && (
                    <div className="flex items-center justify-between py-3.5">
                      <span className="text-sm text-slate-600">NAAC Grade</span>
                      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                        {college.naacGrade}
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
            </div>

            {/* Right Sticky Free Counselling Form */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32">
              <CourseCounsellingForm
                collegeName={college.shortName || college.name}
                coursesList={Array.from(
                  new Set([
                    ...(college.coursesOffered || []),
                    ...(college.fees
                      ? Object.keys(college.fees).map((k) =>
                          k === "btech"
                            ? "B.Tech"
                            : k === "mtech"
                            ? "M.Tech"
                            : k.toUpperCase()
                        )
                      : []),
                  ])
                )}
              />
            </aside>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
