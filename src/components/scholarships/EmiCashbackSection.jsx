"use client";

import { useState } from "react";
import { Wallet, CheckCircle2, Loader2, ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmiCashbackSection({ enabled = true }) {
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refCode, setRefCode] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "MBA",
    emiPlan: "12 Months Full-Course EMI",
  });

  if (!enabled) return null;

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
          type: "emi-cashback",
          category: "emi-cashback",
          paymentOption: "EMI",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit request.");
        return;
      }
      setRefCode(data.referenceNumber);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="emi-cashback" className="scroll-mt-20 py-10 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="container-main">
        <div className="bg-[#441014] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-rose-100 text-xs font-semibold mb-3 sm:mb-4">
                <Wallet className="h-3.5 w-3.5" />
                First EMI Cashback Offer
              </span>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3">
                Your Education EMI Starts Here. Your First EMI Comes Back to You!
              </h2>
              <p className="text-sm sm:text-base text-rose-100/85 leading-relaxed mb-6">
                Eligible students enrolling in a qualifying full-course EMI
                payment plan through Compare Degree may receive a cashback
                equivalent to their first EMI directly into their bank account.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                {[
                  "First EMI cashback benefit",
                  "Direct bank account refund",
                  "On eligible full-course EMI plans",
                  "Subject to verification & offer terms",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-white">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-rose-100/75">
                Cashback is subject to applicable offer conditions, payment
                completion, and eligibility verification.
              </p>
            </div>

            <div className="lg:col-span-5">
              {!showForm && !refCode ? (
                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-6 text-center">
                  <p className="text-sm font-semibold text-white mb-2">
                    Check if your course &amp; EMI plan qualify
                  </p>
                  <p className="text-xs text-rose-100/80 mb-5">
                    Our counselling team verifies eligible partner banks and
                    full-course EMI cashback offers.
                  </p>
                  <Button
                    type="button"
                    onClick={() => setShowForm(true)}
                    className="w-full bg-white text-[#441014] hover:bg-rose-50 font-bold rounded-xl h-11"
                  >
                    Check EMI Cashback Eligibility
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ) : refCode ? (
                <div className="bg-white text-navy rounded-2xl p-6 text-center space-y-2">
                  <CheckCircle2 className="h-9 w-9 text-emerald-600 mx-auto" />
                  <p className="text-base font-bold">Request Received!</p>
                  <p className="text-xs text-slate-600">
                    Reference ID: <strong className="text-crimson">{refCode}</strong>
                  </p>
                  <p className="text-xs text-slate-500">
                    Our team will confirm your EMI cashback eligibility shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white text-navy rounded-2xl p-6 space-y-3"
                >
                  <h3 className="text-sm font-bold">Check EMI Cashback Eligibility</h3>
                  {error && (
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-red-50 text-red-700 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Mobile Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
                  />
                  <select
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white outline-none"
                  >
                    {["MBA", "MCA", "BBA", "BCA", "BA", "B.Com", "MA", "M.Com", "Other"].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )}
                  </select>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl h-10"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : null}
                    Submit Request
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
