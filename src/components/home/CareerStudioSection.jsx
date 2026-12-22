"use client";

import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Target,
  GraduationCap,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/shared/SectionWrapper";
import MobileRollerCarousel from "@/components/shared/MobileRollerCarousel";

const USPS = [
  {
    id: "resume",
    icon: FileText,
    title: "Role-Specific Resume Builder",
    description:
      "6 ATS-friendly templates, multiple experience & project entries, achievements, LinkedIn links, PDF import, and clean PDF export.",
  },
  {
    id: "ats",
    icon: ShieldCheck,
    title: "ATS Compatibility Checker",
    description:
      "Upload or paste your resume alongside a job description to review keyword match, skill gaps, formatting, and estimated ATS readiness.",
  },
  {
    id: "assessment",
    icon: Target,
    title: "Timed Skill Assessments",
    description:
      "Test yourself across Technology, Management, and Finance roles with beginner to advanced levels, explanations, and readiness reports.",
  },
  {
    id: "degrees",
    icon: GraduationCap,
    title: "Verified UG & PG Matches",
    description:
      "Get online degree suggestions pulled strictly from Compare Degree’s real university database—never short courses or fake listings.",
  },
];

const WORKFLOW_STEPS = [
  "Profile",
  "Resume",
  "Skill Test",
  "Degree Match",
];

function UspCard({ item }) {
  const Icon = item.icon;
  return (
    <div className="bg-[#f8f9fb] border border-slate-200/90 rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-start hover:border-slate-300 transition-colors">
      <div className="h-10 w-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center text-crimson mb-4 shrink-0">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold text-navy mb-2 leading-snug">
        {item.title}
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}

export default function CareerStudioSection() {
  return (
    <SectionWrapper className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson mb-2.5">
              Career Studio
            </p>
            <h2 className="heading-2 mb-3 text-balance">
              Assess. Improve.{" "}
              <span className="text-crimson block">
                Discover Your Next Degree.
              </span>
            </h2>
            <p className="text-body mb-6">
              Go beyond comparing colleges. Our free student workspace helps you
              prepare a stronger resume, identify real skill gaps, and match
              with UGC-approved online UG &amp; PG degrees suited to your goals.
            </p>

            {/* Clean Step Line */}
            <div className="flex flex-wrap items-center gap-2 mb-6 text-xs font-semibold text-slate-600">
              {WORKFLOW_STEPS.map((step, idx) => (
                <div key={step} className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-navy">
                    {step}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <span className="text-slate-300">&rarr;</span>
                  )}
                </div>
              ))}
            </div>

            {/* Trust Points */}
            <ul className="space-y-2 mb-7 text-xs sm:text-sm text-slate-600">
              {[
                "Free for students with Email OTP verification",
                "Private workspace with saved resumes & test history",
                "Direct links to verified Compare Degree programs",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Button
                asChild
                className="bg-crimson hover:bg-crimson-dark text-white font-semibold h-11 px-6 rounded-xl text-sm"
              >
                <Link href="/career-studio">
                  Open Career Studio
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-slate-300 text-navy hover:bg-slate-50 font-semibold h-11 px-5 rounded-xl text-sm"
              >
                <Link href="/courses">Browse Degrees</Link>
              </Button>
            </div>
          </div>

          {/* Right USPs Column */}
          <div className="lg:col-span-7">
            {/* Mobile: Auto-advancing roller carousel */}
            <div className="sm:hidden">
              <MobileRollerCarousel
                items={USPS}
                renderItem={(item) => <UspCard item={item} />}
                getKey={(item) => item.id}
                ariaLabelPrefix="Career Studio feature"
              />
            </div>

            {/* Tablet / Desktop: Clean 2x2 Grid */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-4">
              {USPS.map((item) => (
                <UspCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
