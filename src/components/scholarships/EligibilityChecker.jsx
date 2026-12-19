"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Gift,
  Wallet,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const COURSES = ["MBA", "MCA", "BBA", "BCA", "BA", "B.Com", "MA", "M.Com", "Other"];

const INITIAL_ANSWERS = {
  name: "",
  phone: "",
  email: "",
  course: "MBA",
  university: "",
  percentage: "",
  defence: "No",
  differentlyAbled: "No",
  sports: "No",
  singleGirlChild: "No",
  singleMother: "No",
  needBased: "No",
  paymentOption: "EMI",
  exploreReferral: "No",
};

function YesNoToggle({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
      <span className="text-xs sm:text-sm font-medium text-navy leading-snug">{label}</span>
      <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 shrink-0">
        {["Yes", "No"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 sm:px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              value === opt
                ? opt === "Yes"
                  ? "bg-crimson text-white"
                  : "bg-navy text-white"
                : "text-slate-600 hover:text-navy"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function EligibilityChecker({
  categories = [],
  universities = [],
  maxScholarshipAmount = 50000,
  referralRewardAmount = 7000,
  onApplyPrefill,
}) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const update = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const getPercent = (slug, fallback) => {
    const found = categories.find((c) => c.slug === slug);
    return found?.maxPercent ?? fallback;
  };

  const handleNext = () => {
    if (!answers.name.trim() || !answers.phone.trim()) {
      setError("Please enter your full name and mobile number to continue.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleCheck = (e) => {
    e.preventDefault();
    const pct = parseFloat(answers.percentage) || 0;
    const matched = [];

    if (pct > 80) {
      matched.push({
        slug: "merit",
        title: "Academic Excellence Scholarship",
        percent: getPercent("merit", 10),
        reason: `Qualifying score ${pct}% (above 80%)`,
      });
    }
    if (answers.defence === "Yes") {
      matched.push({
        slug: "defence",
        title: "Defence Heroes Scholarship",
        percent: getPercent("defence", 20),
        reason: "Defence personnel / family background",
      });
    }
    if (answers.differentlyAbled === "Yes") {
      matched.push({
        slug: "differently-abled",
        title: "Inclusive Education Scholarship",
        percent: getPercent("differently-abled", 20),
        reason: "Differently-abled student category",
      });
    }
    if (answers.sports === "Yes") {
      matched.push({
        slug: "sports",
        title: "Sports Achievement Scholarship",
        percent: getPercent("sports", 20),
        reason: "Recognized sports achievement",
      });
    }
    if (answers.singleGirlChild === "Yes") {
      matched.push({
        slug: "single-girl-child",
        title: "Single Girl Child Scholarship",
        percent: getPercent("single-girl-child", 10),
        reason: "Single girl child category",
      });
    }
    if (answers.singleMother === "Yes") {
      matched.push({
        slug: "single-mother",
        title: "Single Mother Support Scholarship",
        percent: getPercent("single-mother", 10),
        reason: "Single-mother-led family category",
      });
    }

    // Sort highest benefit first
    matched.sort((a, b) => b.percent - a.percent);

    setResult({
      matched,
      needBased: answers.needBased === "Yes",
      emiCashback: answers.paymentOption === "EMI",
      referral: answers.exploreReferral === "Yes",
    });
    setStep(3);
  };

  const reset = () => {
    setResult(null);
    setStep(1);
    setError("");
  };

  const handleApply = () => {
    if (!onApplyPrefill) return;
    const bestCategory =
      result?.matched?.[0]?.slug || (result?.needBased ? "need-based" : "merit");
    onApplyPrefill({
      name: answers.name,
      phone: answers.phone,
      email: answers.email,
      course: answers.course,
      university: answers.university,
      percentage: answers.percentage,
      category: bestCategory,
      paymentOption: answers.paymentOption,
      defenceDetails:
        answers.defence === "Yes" ? "Eligible defence background indicated" : "",
      specialEligibility: [
        answers.differentlyAbled === "Yes" ? "Differently-Abled" : null,
        answers.sports === "Yes" ? "Sports Achievement" : null,
        answers.singleGirlChild === "Yes" ? "Single Girl Child" : null,
        answers.singleMother === "Yes" ? "Single Mother Family" : null,
        answers.needBased === "Yes" ? "Need-Based Assistance" : null,
      ]
        .filter(Boolean)
        .join(", "),
      eligibilitySummary: result,
    });
  };

  return (
    <section id="eligibility-checker" className="scroll-mt-20 py-10 sm:py-20 bg-white border-y border-slate-200">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-2">
            Interactive Tool
          </p>
          <h2 className="heading-2 mb-2.5 sm:mb-3">Scholarship Eligibility Checker</h2>
          <p className="text-body">
            Answer a few quick questions to discover the scholarships and
            financial assistance options you may qualify for.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Progress Header */}
          <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy">
              <span className="h-6 w-6 rounded-full bg-crimson text-white inline-flex items-center justify-center text-xs shrink-0">
                {step}
              </span>
              <span className="truncate">
                {step === 1
                  ? "Basic Details & Course"
                  : step === 2
                  ? "Eligibility Questions"
                  : "Your Preliminary Result"}
              </span>
            </div>
            <div className="w-20 sm:w-40 h-2 bg-slate-200 rounded-full overflow-hidden shrink-0">
              <div
                className="h-full bg-crimson transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 sm:p-8">
            {step === 1 && (
              <div className="space-y-5">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      1. Full Name *
                    </label>
                    <input
                      type="text"
                      value={answers.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      2. Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={answers.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      3. Email Address
                    </label>
                    <input
                      type="email"
                      value={answers.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      4. Interested Course
                    </label>
                    <select
                      value={answers.course}
                      onChange={(e) => update("course", e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    >
                      {COURSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      5. Interested University
                    </label>
                    <select
                      value={answers.university}
                      onChange={(e) => update("university", e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    >
                      <option value="">Not decided yet</option>
                      {universities.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                      <option value="Other">Other University</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      6. Previous Academic Percentage (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={answers.percentage}
                      onChange={(e) => update("percentage", e.target.value)}
                      placeholder="e.g. 84"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-6 h-11"
                  >
                    Next Step
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleCheck} className="space-y-3">
                <YesNoToggle
                  label="7. Are you from a defence background?"
                  value={answers.defence}
                  onChange={(v) => update("defence", v)}
                />
                <YesNoToggle
                  label="8. Are you a differently-abled student?"
                  value={answers.differentlyAbled}
                  onChange={(v) => update("differentlyAbled", v)}
                />
                <YesNoToggle
                  label="9. Do you have a recognized sports achievement?"
                  value={answers.sports}
                  onChange={(v) => update("sports", v)}
                />
                <YesNoToggle
                  label="10. Are you a single girl child?"
                  value={answers.singleGirlChild}
                  onChange={(v) => update("singleGirlChild", v)}
                />
                <YesNoToggle
                  label="11. Are you from a single-mother-led family?"
                  value={answers.singleMother}
                  onChange={(v) => update("singleMother", v)}
                />
                <YesNoToggle
                  label="12. Are you looking for need-based financial assistance?"
                  value={answers.needBased}
                  onChange={(v) => update("needBased", v)}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
                  <span className="text-sm font-medium text-navy">
                    13. Preferred Payment Option
                  </span>
                  <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 shrink-0 self-start sm:self-auto">
                    {["Full Payment", "EMI"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => update("paymentOption", opt)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          answers.paymentOption === opt
                            ? "bg-navy text-white"
                            : "text-slate-600 hover:text-navy"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <YesNoToggle
                  label="14. Do you want to explore referral rewards?"
                  value={answers.exploreReferral}
                  onChange={(v) => update("exploreReferral", v)}
                />

                <div className="pt-4 flex items-center justify-between gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="rounded-xl h-11"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-6 h-11"
                  >
                    Check My Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}

            {step === 3 && result && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto mb-2" />
                  <h3 className="text-lg sm:text-xl font-bold text-navy mb-1">
                    Congratulations! You may qualify for scholarship or financial
                    assistance through Compare Degree.
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Based on your profile for <strong>{answers.course}</strong>
                    {answers.university ? ` at ${answers.university}` : ""}.
                  </p>
                </div>

                {result.matched.length > 0 ? (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Potential Scholarship Categories
                    </p>
                    <div className="space-y-2.5">
                      {result.matched.map((item) => (
                        <div
                          key={item.slug}
                          className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50/70"
                        >
                          <div>
                            <p className="text-sm font-bold text-navy">
                              {item.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {item.reason}
                            </p>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-crimson/10 text-crimson text-xs font-bold shrink-0">
                            Up to {item.percent}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
                    No direct category matched yet, but you can still request a
                    personalized <strong>Need-Based Scholarship Assessment</strong>{" "}
                    (up to ₹{maxScholarshipAmount.toLocaleString("en-IN")}).
                  </div>
                )}

                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <Sparkles className="h-4 w-4 text-crimson mb-1.5" />
                    <p className="text-xs font-bold text-navy">
                      Need-Based Support
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {result.needBased
                        ? `Recommended: Up to ₹${maxScholarshipAmount.toLocaleString(
                            "en-IN"
                          )} assessment`
                        : "Available on counsellor evaluation"}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <Wallet className="h-4 w-4 text-crimson mb-1.5" />
                    <p className="text-xs font-bold text-navy">
                      EMI Cashback Offer
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {result.emiCashback
                        ? "Eligible to check First EMI Cashback"
                        : "Available on qualifying full-course EMI"}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 bg-white">
                    <Gift className="h-4 w-4 text-crimson mb-1.5" />
                    <p className="text-xs font-bold text-navy">
                      Referral Reward
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {result.referral
                        ? `Flat ₹${referralRewardAmount.toLocaleString(
                            "en-IN"
                          )} per verified referral`
                        : "Refer friends & earn separately"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    <strong>Disclaimer:</strong> This checker provides
                    preliminary eligibility only. Final approval, exact
                    scholarship percentage, and benefit amounts are subject to
                    verification and applicable program terms.
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    onClick={handleApply}
                    className="flex-1 bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl h-11"
                  >
                    Apply for Scholarship
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={reset}
                    className="rounded-xl h-11"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Check Again
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
