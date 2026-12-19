"use client";

import { useState } from "react";
import { Gift, CheckCircle2, Loader2, ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReferralSection({ referralRewardAmount = 7000 }) {
  const [form, setForm] = useState({
    referrerName: "",
    referrerPhone: "",
    name: "",
    phone: "",
    email: "",
    course: "MBA",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refCode, setRefCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/scholarships/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          type: "referral",
          category: "referral",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to register referral.");
        return;
      }
      setRefCode(data.referenceNumber);
      setForm({
        referrerName: "",
        referrerPhone: "",
        name: "",
        phone: "",
        email: "",
        course: "MBA",
      });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="referral-program" className="scroll-mt-20 py-14 sm:py-20 bg-white border-t border-slate-200">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold mb-4">
              <Gift className="h-3.5 w-3.5" />
              Separate Referral Rewards Program
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-navy tracking-tight mb-4">
              Refer a Student. Earn ₹{referralRewardAmount.toLocaleString("en-IN")}.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Refer a student to Compare Degree for UG or PG online degree
              counselling and admission assistance. Receive a flat referral
              reward of ₹{referralRewardAmount.toLocaleString("en-IN")} for every
              successful and verified referral, subject to the referral
              program&apos;s terms and conditions.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {[
                "Flat reward per verified admission",
                "Unique referral tracking reference",
                "Open for UG & PG online programs",
                "Separate from tuition scholarships",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500">
              Note: Referral rewards are completely separate from student
              tuition scholarship benefits and are paid only after verified
              admission completion under the referral policy.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              {refCode ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-bold text-navy">
                    Referral Registered!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Track your referral using this reference ID:
                  </p>
                  <p className="text-lg font-bold text-purple-700 bg-white border border-purple-200 rounded-xl px-4 py-2 inline-block">
                    {refCode}
                  </p>
                  <div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setRefCode("")}
                      className="rounded-xl mt-2"
                    >
                      Refer Another Student
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-base font-bold text-navy">
                    Register a Referral
                  </h3>
                  {error && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name (Referrer) *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.referrerName}
                        onChange={(e) =>
                          setForm({ ...form, referrerName: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Mobile Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.referrerPhone}
                        onChange={(e) =>
                          setForm({ ...form, referrerPhone: e.target.value })
                        }
                        placeholder="10-digit number"
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Student&apos;s Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Friend's full name"
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Student&apos;s Mobile *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="10-digit number"
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Student&apos;s Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="optional"
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Interested Course
                      </label>
                      <select
                        value={form.course}
                        onChange={(e) =>
                          setForm({ ...form, course: e.target.value })
                        }
                        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-purple-600"
                      >
                        {["MBA", "MCA", "BBA", "BCA", "BA", "B.Com", "MA", "M.Com", "Other"].map(
                          (c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-xl h-11"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    Refer &amp; Earn ₹{referralRewardAmount.toLocaleString("en-IN")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
