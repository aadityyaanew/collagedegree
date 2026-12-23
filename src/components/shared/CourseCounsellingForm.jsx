"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Headphones, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { identifyVisitor } from "@/components/shared/VisitorTracker";

const DEFAULT_COURSES = [
  "MBA",
  "MCA",
  "BBA",
  "BCA",
  "B.Com",
  "M.Com",
  "BA",
  "MA",
  "Other",
];

export default function CourseCounsellingForm({
  courseName = "",
  collegeName = "",
  coursesList = [],
}) {
  const showCourseSelect = Boolean(collegeName) || !courseName;
  const availableCourses =
    coursesList.length > 0 ? coursesList : DEFAULT_COURSES;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    course: courseName || availableCourses[0] || "MBA",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const resolvedTitle = collegeName || courseName || "Online Degree";
  const selectedCourseLabel = showCourseSelect
    ? form.course
    : courseName || "Online Degree";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please enter your name and mobile number.");
      return;
    }

    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/counselling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          state: form.state.trim() || "Not specified",
          preferredCourse: selectedCourseLabel,
          source: collegeName
            ? `College Page (${collegeName})`
            : `Course Page (${selectedCourseLabel})`,
          answersSummary: collegeName ? { college: collegeName } : {},
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Could not submit your request.");
        return;
      }

      identifyVisitor({
        phone: form.phone.trim(),
        email: form.email.trim(),
      });
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-[#441014] text-white px-5 py-4">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-200 mb-1">
          <Headphones className="h-3.5 w-3.5" />
          <span>100% Free Counselling</span>
        </div>
        <h3 className="text-lg font-bold leading-snug">
          Get Free Guidance for {resolvedTitle}
        </h3>
        <p className="text-xs text-rose-100/85 mt-1">
          Compare fees, EMI options &amp; scholarships with an expert advisor.
        </p>
      </div>

      {/* Body */}
      <div className="p-5">
        {submitted ? (
          <div className="py-6 text-center space-y-2.5">
            <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
            <h4 className="text-base font-bold text-navy">Request Received!</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our counsellor will call you shortly regarding{" "}
              <strong>{selectedCourseLabel}</strong>
              {collegeName ? ` at ${collegeName}` : ""} fees, eligibility, and
              scholarships.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  name: "",
                  phone: "",
                  email: "",
                  state: "",
                  course: courseName || availableCourses[0] || "MBA",
                });
              }}
              className="mt-2 rounded-xl text-xs h-9"
            >
              Submit Another Enquiry
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your full name"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="10-digit mobile number"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
              />
            </div>

            {showCourseSelect && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Course Interested In *
                </label>
                <select
                  required
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                >
                  {availableCourses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                State / City
              </label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                placeholder="e.g. Delhi NCR"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm shadow-xs"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Get Free Counselling
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>No spam &middot; 100% free &amp; unbiased guidance</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
