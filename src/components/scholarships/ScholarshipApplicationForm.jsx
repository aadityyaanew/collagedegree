"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Upload,
  FileText,
  ArrowRight,
  AlertCircle,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { openLeadModal } from "@/components/shared/LeadPopupModal";

const COURSES = ["MBA", "MCA", "BBA", "BCA", "BA", "B.Com", "MA", "M.Com", "Other"];
const INCOME_RANGES = [
  "Below ₹3 Lakhs",
  "₹3 Lakhs – ₹6 Lakhs",
  "₹6 Lakhs – ₹10 Lakhs",
  "Above ₹10 Lakhs",
  "Prefer not to say",
];
const COUNSELLING_TIMES = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 PM – 4 PM)",
  "Evening (4 PM – 8 PM)",
  "Anytime",
];

export default function ScholarshipApplicationForm({
  categories = [],
  universities = [],
  prefillData = null,
}) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const [formData, setFormData] = useState(() => ({
    name: "",
    phone: "",
    email: "",
    course: "MBA",
    university: "",
    percentage: "",
    category: "merit",
    familyIncome: "",
    employmentStatus: "Student",
    defenceDetails: "",
    specialEligibility: "",
    documentUrl: "",
    documentName: "",
    preferredTime: "Evening (4 PM – 8 PM)",
    paymentOption: "EMI",
    eligibilitySummary: null,
    ...(prefillData || {}),
  }));

  const update = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/scholarships/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to upload file.");
      } else {
        setFormData((prev) => ({
          ...prev,
          documentUrl: data.url,
          documentName: data.fileName || file.name,
        }));
      }
    } catch {
      setError("Upload failed. You can still submit and share documents later.");
    } finally {
      setUploading(false);
    }
  };

  const validateStep1 = () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Full name and mobile number are required.");
      return false;
    }
    if (formData.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/scholarships/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          type: "scholarship",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your application.");
        return;
      }
      setSubmittedRef(data.referenceNumber);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const categoryOptions = [
    ...categories.map((c) => ({ slug: c.slug, label: c.title })),
    { slug: "need-based", label: "Need-Based Financial Assistance" },
  ];

  return (
    <section id="apply-scholarship" className="scroll-mt-20 py-10 sm:py-20 bg-slate-50">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-2">
            Online Application
          </p>
          <h2 className="heading-2 mb-2.5 sm:mb-3">Apply for Scholarship</h2>
          <p className="text-body">
            Submit your details in three quick steps. Our counselling team will
            verify eligibility and contact you with your personalized support
            options.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {submittedRef ? (
            <div className="p-6 sm:p-12 text-center space-y-4">
              <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold text-navy">
                Application Submitted Successfully!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{formData.name}</strong>. Your scholarship
                application has been received and our counselling team has been
                notified.
              </p>
              <div className="inline-block px-5 py-3 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] uppercase tracking-wider text-slate-500">
                  Application Reference Number
                </p>
                <p className="text-lg font-bold text-crimson tracking-wide mt-0.5">
                  {submittedRef}
                </p>
              </div>
              <p className="text-xs text-slate-500">
                Please save this reference number for tracking your application
                status during counselling.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                <Button
                  type="button"
                  onClick={() => {
                    setSubmittedRef("");
                    setStep(1);
                  }}
                  variant="outline"
                  className="rounded-xl h-11"
                >
                  Submit Another Application
                </Button>
                <Button
                  type="button"
                  onClick={openLeadModal}
                  className="bg-navy hover:bg-navy-light text-white rounded-xl h-11"
                >
                  Book Free Counselling
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Step Indicator */}
              <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50">
                {[
                  { n: 1, label: "Student Info" },
                  { n: 2, label: "Eligibility" },
                  { n: 3, label: "Docs & Submit" },
                ].map((s) => (
                  <button
                    key={s.n}
                    type="button"
                    onClick={() => {
                      if (s.n === 1 || validateStep1()) setStep(s.n);
                    }}
                    className={`py-2.5 sm:py-3.5 px-1.5 sm:px-2 text-[10px] sm:text-sm font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 border-b-2 transition-colors cursor-pointer ${
                      step === s.n
                        ? "border-crimson text-crimson bg-white"
                        : "border-transparent text-slate-500 hover:text-navy"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full text-[11px] inline-flex items-center justify-center shrink-0 ${
                        step === s.n
                          ? "bg-crimson text-white"
                          : step > s.n
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {s.n}
                    </span>
                    <span className="leading-tight text-center">{s.label}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-4 sm:space-y-5">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Student Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Full name"
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="you@example.com"
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Course Interested In
                        </label>
                        <select
                          value={formData.course}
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
                          University Preference
                        </label>
                        <select
                          value={formData.university}
                          onChange={(e) => update("university", e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        >
                          <option value="">Open to recommendations</option>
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
                          Academic Percentage (%)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={formData.percentage}
                          onChange={(e) => update("percentage", e.target.value)}
                          placeholder="e.g. 82"
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <Button
                        type="button"
                        onClick={() => {
                          if (validateStep1()) setStep(2);
                        }}
                        className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-6 h-11"
                      >
                        Next: Eligibility Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Scholarship Category
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => update("category", e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        >
                          {categoryOptions.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Family Income Range
                        </label>
                        <select
                          value={formData.familyIncome}
                          onChange={(e) => update("familyIncome", e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        >
                          <option value="">Select range</option>
                          {INCOME_RANGES.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Employment Status
                        </label>
                        <select
                          value={formData.employmentStatus}
                          onChange={(e) =>
                            update("employmentStatus", e.target.value)
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        >
                          <option value="Student">Student</option>
                          <option value="Working Professional">
                            Working Professional
                          </option>
                          <option value="Self-Employed">Self-Employed</option>
                          <option value="Job Seeker">Job Seeker</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Preferred Payment Option
                        </label>
                        <select
                          value={formData.paymentOption}
                          onChange={(e) =>
                            update("paymentOption", e.target.value)
                          }
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                        >
                          <option value="EMI">Full-Course EMI</option>
                          <option value="Full Payment">Full Payment</option>
                          <option value="Semester-wise">Semester-wise</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Defence Background Details (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.defenceDetails}
                        onChange={(e) =>
                          update("defenceDetails", e.target.value)
                        }
                        placeholder="Serving/retired rank, service branch, or dependent relation"
                        className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Disability / Sports / Single Girl Child Details (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.specialEligibility}
                        onChange={(e) =>
                          update("specialEligibility", e.target.value)
                        }
                        placeholder="Briefly mention relevant certificates or achievements"
                        className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-between gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(1)}
                        className="rounded-xl h-11"
                      >
                        Back
                      </Button>
                      <Button
                        type="button"
                        onClick={() => setStep(3)}
                        className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-6 h-11"
                      >
                        Next: Documents &amp; Submit
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Supporting Document Upload (Optional — PDF/JPG/PNG, max 5 MB)
                      </label>
                      {formData.documentUrl ? (
                        <div className="flex items-center justify-between p-3.5 rounded-xl border border-emerald-200 bg-emerald-50">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="h-4 w-4 text-emerald-600 shrink-0" />
                            <span className="text-sm font-medium text-emerald-900 truncate">
                              {formData.documentName || "Document uploaded"}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                documentUrl: "",
                                documentName: "",
                              }))
                            }
                            className="p-1 text-emerald-700 hover:text-red-600"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-slate-200 hover:border-crimson/40 bg-slate-50 cursor-pointer transition-colors">
                          {uploading ? (
                            <Loader2 className="h-6 w-6 text-crimson animate-spin mb-1" />
                          ) : (
                            <Upload className="h-6 w-6 text-slate-400 mb-1" />
                          )}
                          <span className="text-sm font-medium text-navy">
                            {uploading
                              ? "Uploading document..."
                              : "Click to upload mark sheet or certificate"}
                          </span>
                          <span className="text-xs text-slate-500 mt-0.5">
                            You can also share documents later during counselling
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.webp"
                            className="hidden"
                            disabled={uploading}
                            onChange={handleFileUpload}
                          />
                        </label>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Counselling Time
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          update("preferredTime", e.target.value)
                        }
                        className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-crimson focus:ring-2 focus:ring-crimson/15 outline-none"
                      >
                        {COUNSELLING_TIMES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(2)}
                        className="rounded-xl h-11"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        disabled={submitting || uploading}
                        className="flex-1 bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl h-11"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Scholarship Application"
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={openLeadModal}
                        className="rounded-xl h-11 border-navy text-navy hover:bg-navy hover:text-white"
                      >
                        Book Free Counselling
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
