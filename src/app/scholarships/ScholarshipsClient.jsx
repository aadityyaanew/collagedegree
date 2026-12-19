"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Shield,
  HeartHandshake,
  Trophy,
  Sparkles,
  Users,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  GraduationCap,
  FileCheck2,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { openLeadModal } from "@/components/shared/LeadPopupModal";
import EligibilityChecker from "@/components/scholarships/EligibilityChecker";
import ScholarshipApplicationForm from "@/components/scholarships/ScholarshipApplicationForm";
import ReferralSection from "@/components/scholarships/ReferralSection";
import EmiCashbackSection from "@/components/scholarships/EmiCashbackSection";
import {
  DEFAULT_SCHOLARSHIP_CONFIG,
  SCHOLARSHIP_FAQS,
  SCHOLARSHIP_TERMS,
} from "@/lib/scholarshipDefaults";

const ICON_MAP = {
  award: Award,
  shield: Shield,
  heart: HeartHandshake,
  trophy: Trophy,
  sparkles: Sparkles,
  users: Users,
};

const ACCENT_MAP = {
  blue: {
    badge: "bg-crimson-50 text-crimson border-crimson/20",
    iconBg: "bg-crimson-50 text-crimson group-hover:bg-crimson group-hover:text-white",
    border: "hover:border-crimson/40",
  },
  purple: {
    badge: "bg-rose-50 text-[#441014] border-rose-200",
    iconBg: "bg-rose-50 text-[#441014] group-hover:bg-[#441014] group-hover:text-white",
    border: "hover:border-rose-300",
  },
  crimson: {
    badge: "bg-crimson-50 text-crimson border-crimson/20",
    iconBg: "bg-crimson-50 text-crimson group-hover:bg-crimson group-hover:text-white",
    border: "hover:border-crimson/40",
  },
};

export default function ScholarshipsClient({
  config = DEFAULT_SCHOLARSHIP_CONFIG,
  universities = [],
}) {
  const [prefillData, setPrefillData] = useState(null);
  const [prefillKey, setPrefillKey] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileCatIndex, setMobileCatIndex] = useState(0);

  const activeCategories = (config.categories || []).filter((c) => c.active !== false);
  const safeCatIndex =
    activeCategories.length > 0 ? mobileCatIndex % activeCategories.length : 0;
  const activeMobileCat = activeCategories[safeCatIndex];
  const maxAmount = Number(config.maxScholarshipAmount) || 50000;
  const referralAmount = Number(config.referralRewardAmount) || 7000;

  const handlePrevCat = () => {
    setMobileCatIndex((prev) =>
      activeCategories.length > 0
        ? (prev - 1 + activeCategories.length) % activeCategories.length
        : 0
    );
  };

  const handleNextCat = () => {
    setMobileCatIndex((prev) =>
      activeCategories.length > 0 ? (prev + 1) % activeCategories.length : 0
    );
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleApplyPrefill = (data) => {
    setPrefillData(data);
    setPrefillKey((k) => k + 1);
    scrollTo("apply-scholarship");
  };

  const renderCategoryCard = (cat) => {
    const Icon = ICON_MAP[cat.iconKey] || Award;
    const style = ACCENT_MAP[cat.accent] || ACCENT_MAP.blue;

    return (
      <motion.div
        key={cat.slug}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className={`group bg-white rounded-2xl border border-slate-200 ${style.border} p-5 sm:p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all h-full`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div
              className={`h-11 w-11 rounded-xl flex items-center justify-center transition-colors ${style.iconBg}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span
              className={`px-3 py-1 rounded-full border text-xs font-bold ${style.badge}`}
            >
              Up to {cat.maxPercent}%
            </span>
          </div>

          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            {cat.shortLabel}
          </p>
          <h3 className="text-lg font-bold text-navy mb-2">{cat.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {cat.summary}
          </p>

          <ul className="space-y-2 mb-5 sm:mb-6">
            {(cat.eligibilityBullets || []).map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => handleApplyPrefill({ category: cat.slug })}
          className="w-full rounded-xl border-slate-200 hover:border-crimson hover:text-crimson hover:bg-crimson-50 font-semibold text-sm h-10"
        >
          Apply for This Scholarship
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </motion.div>
    );
  };

  return (
    <main className="flex-1 bg-white pb-32 lg:pb-0">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 pt-8 sm:pt-16 pb-10 sm:pb-16">
        <div className="container-main">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-crimson-50 border border-crimson/15 text-crimson text-[11px] sm:text-xs font-semibold mb-4 sm:mb-5 max-w-full">
              <GraduationCap className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {config.programName || "Compare Degree Scholarship & Financial Assistance Program"}
              </span>
            </span>

            <h1 className="text-[26px] sm:text-5xl font-extrabold text-navy tracking-tight leading-tight mb-3 sm:mb-4">
              Scholarships &amp; Financial Support up to{" "}
              <span className="text-crimson">₹{maxAmount.toLocaleString("en-IN")}</span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8">
              Making UGC-approved UG &amp; PG online degrees more affordable and
              accessible through merit-based scholarships, special-category
              support, referral rewards, and need-based financial assistance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
              <Button
                type="button"
                onClick={() => scrollTo("apply-scholarship")}
                className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-white font-semibold h-11 sm:h-12 px-7 rounded-xl text-sm sm:text-base shadow-xs"
              >
                Apply for Scholarship
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={openLeadModal}
                className="w-full sm:w-auto border-slate-300 text-navy hover:bg-slate-50 font-semibold h-11 sm:h-12 px-7 rounded-xl text-sm sm:text-base"
              >
                <Headphones className="mr-2 h-4 w-4 text-crimson" />
                Get Free Counselling
              </Button>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-100">
              {[
                { label: "Max Scholarship", value: `Up to ₹${maxAmount.toLocaleString("en-IN")}` },
                { label: "Categories", value: `${activeCategories.length} Dedicated Plans` },
                { label: "Referral Reward", value: `Flat ₹${referralAmount.toLocaleString("en-IN")}` },
                { label: "Counselling", value: "100% Free" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="text-center rounded-xl bg-slate-50/80 border border-slate-100 p-3 sm:p-0 sm:bg-transparent sm:border-0"
                >
                  <p className="text-base sm:text-xl font-bold text-navy">{item.value}</p>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship Categories Grid */}
      <section id="categories" className="py-10 sm:py-20 bg-slate-50">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-2">
              Explore Programs
            </p>
            <h2 className="heading-2 mb-2.5 sm:mb-3">Scholarship Categories &amp; Eligibility</h2>
            <p className="text-body">
              Choose the category that best matches your academic, family, or
              achievement background across eligible UG and PG online degrees.
            </p>
          </div>

          {/* Mobile: One Category Card at a Time */}
          {activeMobileCat && (
            <div className="sm:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMobileCat.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderCategoryCard(activeMobileCat)}
                </motion.div>
              </AnimatePresence>

              {activeCategories.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-5">
                  <button
                    type="button"
                    onClick={handlePrevCat}
                    aria-label="Previous scholarship category"
                    className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {activeCategories.map((cat, idx) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => setMobileCatIndex(idx)}
                        aria-label={`Show ${cat.shortLabel || cat.title}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === safeCatIndex
                            ? "w-6 bg-crimson"
                            : "w-2 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNextCat}
                    aria-label="Next scholarship category"
                    className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Desktop / Tablet Grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeCategories.map((cat) => renderCategoryCard(cat))}
          </div>
        </div>
      </section>

      {/* Need-Based Financial Assistance Banner */}
      <section className="py-10 sm:py-20 bg-white border-t border-slate-200">
        <div className="container-main">
          <div className="bg-[#441014] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold mb-3 sm:mb-4">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  Need-Based Financial Assistance
                </span>
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
                  &ldquo;Education Should Never Stop Because of Financial Difficulties.&rdquo;
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4 sm:mb-5">
                  Compare Degree understands that every student&apos;s financial
                  circumstances are different. Our counselling team provides
                  personalized financial assistance and scholarship recommendations
                  to eligible students based on their academic background,
                  financial situation, chosen university, and course eligibility.
                </p>
                <p className="text-xs text-slate-300/90 p-3 sm:p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <strong>Important:</strong> The ₹{maxAmount.toLocaleString("en-IN")}{" "}
                  scholarship is the maximum possible assistance, not a guaranteed
                  amount. Actual scholarship eligibility and amount depend on the
                  assessment and applicable university or program conditions.
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-6 space-y-3">
                  {[
                    `Up to ₹${maxAmount.toLocaleString("en-IN")} financial assistance`,
                    "Personalized scholarship assessment",
                    "Counselling team evaluation",
                    "Eligible UG & PG online degree programs",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-white">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                  <div className="pt-3">
                    <Button
                      type="button"
                      onClick={() => handleApplyPrefill({ category: "need-based" })}
                      className="w-full bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl h-11"
                    >
                      Apply for Need-Based Scholarship
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Eligibility Checker */}
      <EligibilityChecker
        categories={activeCategories}
        universities={universities}
        maxScholarshipAmount={maxAmount}
        referralRewardAmount={referralAmount}
        onApplyPrefill={handleApplyPrefill}
      />

      {/* Multi-Step Scholarship Application Form */}
      <ScholarshipApplicationForm
        key={prefillKey}
        categories={activeCategories}
        universities={universities}
        prefillData={prefillData}
      />

      {/* Separate Referral Reward Program */}
      <ReferralSection referralRewardAmount={referralAmount} />

      {/* First EMI Cashback Offer */}
      <EmiCashbackSection enabled={config.emiCashbackEnabled !== false} />

      {/* Trust Strip */}
      <section className="py-8 sm:py-12 bg-white border-t border-slate-200">
        <div className="container-main">
          <div className="grid sm:grid-cols-3 gap-3 sm:gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Verified University Partners",
                desc: "Scholarships apply across recognized UGC-DEB approved online degree programs.",
              },
              {
                icon: FileCheck2,
                title: "Transparent Evaluation",
                desc: "Every application receives a clear reference ID and documented eligibility review.",
              },
              {
                icon: Headphones,
                title: "Dedicated Student Support",
                desc: "Zero counselling fees—our advisors guide you from shortlisting to enrollment.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-crimson shrink-0">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-10 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
            <h2 className="heading-2 mb-2.5 sm:mb-3">Scholarship FAQs</h2>
            <p className="text-body">
              Common questions about eligibility, documents, referral rewards,
              and EMI cashback.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
            {SCHOLARSHIP_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-crimson/30 bg-white"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-navy">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-crimson" : "text-slate-400"
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-8 sm:py-12 bg-white border-t border-slate-200">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-base sm:text-lg font-bold text-navy mb-3 sm:mb-4">
              Important Terms &amp; Conditions
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 sm:gap-y-2.5 text-xs sm:text-sm text-slate-600">
              {SCHOLARSHIP_TERMS.map((term) => (
                <li key={term} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson shrink-0 mt-1.5 sm:mt-2" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing Tagline */}
      <section className="py-8 sm:py-12 bg-slate-50 border-t border-slate-200 text-center">
        <div className="container-main">
          <p className="text-base sm:text-xl font-bold text-navy">
            &ldquo;Compare Degree — Your Education, Your Opportunity, Our Support.&rdquo;
          </p>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-[calc(3.75rem+env(safe-area-inset-bottom,0px))] left-0 right-0 z-40 lg:hidden px-3 py-2 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg flex items-center gap-2">
        <Button
          type="button"
          onClick={() => scrollTo("apply-scholarship")}
          className="flex-1 bg-crimson hover:bg-crimson-dark text-white font-bold text-xs h-10 rounded-xl"
        >
          Apply for Scholarship
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={openLeadModal}
          className="flex-1 border-slate-300 text-navy font-bold text-xs h-10 rounded-xl"
        >
          Free Counselling
        </Button>
      </div>
    </main>
  );
}
