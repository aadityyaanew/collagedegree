"use client";

import Link from "next/link";
import {
  GraduationCap,
  Bookmark,
  ArrowRight,
  Clock,
  IndianRupee,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { openLeadModal } from "@/components/shared/LeadPopupModal";

export default function RecommendationsTab({
  recommendations = [],
  savedCourses = [],
  onToggleSaveCourse,
}) {
  return (
    <div className="space-y-5">
      <div className="pb-4 border-b border-slate-200/80">
        <h2 className="text-xl font-bold text-navy tracking-tight">
          Matched UG &amp; PG programs
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Filtered strictly from verified undergraduate and postgraduate degrees in the Compare Degree database.
        </p>
      </div>

      {recommendations.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-500">
          <GraduationCap className="h-9 w-9 text-slate-300 mx-auto mb-2.5" />
          <p className="text-sm font-semibold text-navy">No matching programs yet</p>
          <p className="text-xs mt-1">
            Adjust your degree level or budget in the Profile tab to broaden results.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {recommendations.map((rec) => {
            const isSaved = savedCourses.includes(rec.courseSlug);
            return (
              <div
                key={rec.id}
                className="bg-white border border-slate-200/90 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-navy font-semibold">
                        {rec.level}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        {rec.mode}
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {rec.matchScore}% match
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaveCourse?.(rec.courseSlug)}
                      aria-label={isSaved ? "Unsave program" : "Save program"}
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer shrink-0 ${
                        isSaved
                          ? "bg-crimson-50 border-crimson/40 text-crimson"
                          : "border-slate-200 text-slate-400 hover:text-navy"
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <p className="text-xs font-medium text-crimson mb-0.5">
                    {rec.universityName}
                  </p>
                  <h3 className="text-base font-bold text-navy mb-3">{rec.degreeName}</h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pb-3 mb-3 border-b border-slate-100 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {rec.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-navy">
                      <IndianRupee className="h-3.5 w-3.5 text-slate-400" />
                      {rec.feesLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                      {rec.accreditation}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {rec.whyRecommended}
                  </p>

                  {rec.specializations?.length > 0 && (
                    <p className="text-[11px] text-slate-500 mb-4">
                      Specializations: {rec.specializations.join(", ")}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button asChild variant="outline" className="rounded-lg text-xs h-9 border-slate-300 font-medium">
                    <Link href={rec.programUrl}>
                      Details
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    onClick={openLeadModal}
                    className="rounded-lg text-xs h-9 bg-crimson hover:bg-crimson-dark text-white font-medium"
                  >
                    <Headphones className="h-3.5 w-3.5 mr-1" />
                    Counselling
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
