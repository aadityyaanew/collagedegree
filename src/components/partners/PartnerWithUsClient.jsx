"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Wallet,
  Zap,
  CreditCard,
  Headphones,
  Megaphone,
  Share2,
  LayoutDashboard,
  FileCheck2,
  ShieldCheck,
  ChevronDown,
  Users,
  Briefcase,
  Building2,
  GraduationCap,
  TrendingUp,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileRollerCarousel from "@/components/shared/MobileRollerCarousel";
import PartnerApplicationForms from "./PartnerApplicationForms";

const ECOSYSTEM_FEATURES = [
  { icon: Wallet, title: "Attractive Payouts", desc: "Competitive payout structures across lead generation and admission-based business models." },
  { icon: Zap, title: "Faster Payouts", desc: "Transparent payout process with defined eligibility, verification, and settlement timelines." },
  { icon: CreditCard, title: "EMI Support", desc: "Assistance with EMI options for eligible students to reduce financial barriers to enrollment." },
  { icon: Headphones, title: "Counseling Support", desc: "Experienced admission counselors for student queries, program guidance, and conversions." },
  { icon: Megaphone, title: "Marketing Support", desc: "Creative assistance, campaign guidance, marketing resources, and promotional materials." },
  { icon: Share2, title: "Social Media Management", desc: "Content, promotional campaigns, and digital presence support for eligible partners." },
  { icon: LayoutDashboard, title: "Dedicated CMS Panel", desc: "Centralized CRM system for managing student leads, follow-ups, and sales activities." },
  { icon: FileCheck2, title: "Dedicated APS Panel", desc: "Admission Processing System to simplify application tracking and document coordination." },
];

const EDUPRENEUR_PROFILES = [
  "Admission Counselors",
  "Education Sector Professionals",
  "Marketing Professionals",
  "Coaching Institute Owners",
  "Freelance Counselors",
  "Independent Education Consultants",
  "Individuals with Student Networks",
];

const INCOME_JOURNEY = [
  "Student Network",
  "Counseling",
  "Application",
  "Admission",
  "Eligible Payout",
  "Bank Account",
];

const ONBOARDING_STEPS = [
  { title: "Choose Your Model", desc: "Select LOM, LAM, or Edupreneur." },
  { title: "Submit Application", desc: "Complete the relevant registration form." },
  { title: "RM Connects", desc: "An Authorised Relationship Manager calls you." },
  { title: "Document Verification", desc: "Complete KYC & applicable documentation." },
  { title: "Agreement & Approval", desc: "Review and execute the partner agreement." },
  { title: "Account Activation", desc: "Receive dedicated CMS & APS credentials." },
  { title: "Start Growing", desc: "Generate leads, counsel, and track admissions." },
];

export default function PartnerWithUsClient({ initialFaqs = [] }) {
  const [selectedModel, setSelectedModel] = useState("LAM");
  const [openFaq, setOpenFaq] = useState(0);

  const scrollToApply = (model) => {
    if (model) setSelectedModel(model);
    const el = document.getElementById("partner-apply");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToModels = () => {
    const el = document.getElementById("partnership-models");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const modelCards = [
    {
      id: "LOM",
      badge: "Model 01",
      title: "LOM — Lead Only Model",
      tagline: "Generate Leads. Share Opportunities. Earn Payouts.",
      desc: "Built for partners focused on student lead generation who want to monetize their marketing network without managing full admission operations.",
      steps: [
        "Generate student inquiries",
        "Share qualified leads via CMS or approved process",
        "Compare Degree handles counseling and next steps",
        "Eligible leads are verified",
        "Receive payouts per the agreed structure",
      ],
      features: [
        "Focus purely on lead generation",
        "No full admission operations required",
        "Transparent lead status tracking",
        "Attractive lead-based payout",
        "Marketing guidance & RM support",
      ],
      cta: "Apply for LOM Partnership",
    },
    {
      id: "LAM",
      badge: "Most Popular · Model 02",
      title: "LAM — Lead to Admission",
      tagline: "Take Ownership of the Admission Journey. Earn More.",
      desc: "Designed for partners who want to guide students from inquiry to confirmed admission using our counseling, EMI, CMS, and APS infrastructure.",
      steps: [
        "Generate student leads",
        "Connect and counsel prospective students",
        "Assist with application & documentation",
        "Coordinate via Compare Degree’s APS ecosystem",
        "Receive agreed payouts after verification",
      ],
      features: [
        "Higher admission-based payouts",
        "Full CMS & APS portal access",
        "Counseling & EMI support for students",
        "Marketing creatives & RM support",
        "Full admission status transparency",
      ],
      cta: "Apply for LAM Partnership",
      highlight: true,
    },
    {
      id: "EDUPRENEUR",
      badge: "Model 03 · Independent Counselor",
      title: "Edupreneur Network",
      tagline: "Turn Your Network into a Long-Term Income Opportunity.",
      desc: "Work independently as a freelance education counselor connecting students with UGC-approved online degrees—no company or office required.",
      steps: [
        "Connect with students & working professionals",
        "Counsel them on suitable UG/PG online degrees",
        "Submit applications via our support ecosystem",
        "Earn eligible payouts directly to your bank account",
      ],
      features: [
        "Work independently & remotely",
        "No office or platform setup required",
        "Counseling, EMI & creative resources",
        "Dedicated CMS & APS access as applicable",
        "Dedicated Relationship Manager",
      ],
      cta: "Become an Edupreneur Today",
    },
  ];

  const renderModelCard = (m) => {
    const isDark = Boolean(m.highlight);
    const isEdu = m.id === "EDUPRENEUR";
    return (
      <div
        key={m.id}
        className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full transition-all duration-300 ${
          isDark
            ? "bg-gradient-to-b from-[#441014] via-[#2b0c12] to-navy text-white shadow-2xl shadow-[#441014]/25 border border-crimson/50 md:-translate-y-2"
            : "bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1"
        }`}
      >
        {!isDark && (
          <div
            className={`absolute top-0 left-6 right-6 h-1 rounded-b-full ${
              isEdu ? "bg-[#441014]" : "bg-crimson"
            }`}
          />
        )}

        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span
              className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                isDark
                  ? "bg-crimson text-white shadow-sm"
                  : isEdu
                  ? "bg-rose-50 text-[#441014] border border-rose-200"
                  : "bg-crimson-50 text-crimson border border-crimson/15"
              }`}
            >
              {m.badge}
            </span>
          </div>

          <h3 className={`text-xl font-extrabold mb-1.5 ${isDark ? "text-white" : "text-navy"}`}>
            {m.title}
          </h3>
          <p className={`text-xs font-semibold mb-3 ${isDark ? "text-rose-200" : "text-crimson"}`}>
            {m.tagline}
          </p>
          <p className={`text-sm leading-relaxed mb-5 ${isDark ? "text-slate-200/90" : "text-slate-600"}`}>
            {m.desc}
          </p>

          <div className={`mb-5 p-4 rounded-2xl ${isDark ? "bg-white/8 border border-white/10" : "bg-slate-50 border border-slate-100"}`}>
            <p className={`text-[10px] font-bold uppercase tracking-widest mb-2.5 ${isDark ? "text-rose-200" : "text-slate-400"}`}>
              How it works
            </p>
            <ol className={`space-y-2 text-xs ${isDark ? "text-slate-100" : "text-slate-700"}`}>
              {m.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-2.5">
                  <span
                    className={`h-5 w-5 rounded-full font-bold text-[10px] flex items-center justify-center shrink-0 ${
                      isDark ? "bg-crimson text-white" : "bg-white border border-slate-200 text-navy"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <ul className="space-y-2.5 mb-7">
            {m.features.map((f) => (
              <li
                key={f}
                className={`flex items-start gap-2 text-xs sm:text-sm ${
                  isDark ? "text-slate-100" : "text-slate-700"
                }`}
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 mt-0.5 ${
                    isDark ? "text-emerald-400" : "text-emerald-600"
                  }`}
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          type="button"
          onClick={() => scrollToApply(m.id)}
          className={`w-full h-12 rounded-xl font-bold text-sm cursor-pointer shadow-sm ${
            isDark
              ? "bg-white text-[#441014] hover:bg-rose-50"
              : isEdu
              ? "bg-[#441014] hover:bg-[#5b171d] text-white"
              : "bg-crimson hover:bg-crimson-dark text-white"
          }`}
        >
          {m.cta}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    );
  };

  return (
    <main className="flex-1 bg-white pb-16 lg:pb-0 overflow-x-clip">
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-[#fff5f6]/90 via-white to-white border-b border-slate-200 pt-10 sm:pt-16 pb-12 sm:pb-20 overflow-hidden">
        {/* Soft brand ambient glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-crimson/10 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-navy/5 blur-3xl" />

        <div className="container-main relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-crimson/20 shadow-2xs text-crimson text-xs font-bold mb-5">
                <BadgeCheck className="h-4 w-4" />
                <span>Compare Degree Partnership Ecosystem</span>
              </div>

              <h1 className="text-[28px] sm:text-5xl font-extrabold text-navy tracking-tight leading-[1.12] mb-4 text-balance">
                Build Your Education Business with{" "}
                <span className="text-crimson whitespace-nowrap">
                  Compare Degree.
                </span>
              </h1>

              <p className="text-base sm:text-lg font-semibold text-navy/80 mb-3">
                We Power Your Growth.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7 max-w-xl">
                Whether you generate student leads, manage the complete admission
                journey, or work independently as an education counselor, we give
                you the payouts, CMS, APS, marketing, and counseling support to scale.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Button
                  type="button"
                  onClick={() => scrollToApply("LAM")}
                  className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-white h-12 px-7 rounded-xl font-bold text-sm shadow-lg shadow-crimson/20"
                >
                  Become a Partner
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => scrollToApply("EDUPRENEUR")}
                  className="w-full sm:w-auto border-navy/25 bg-white text-navy hover:bg-slate-50 h-12 px-6 rounded-xl font-bold text-sm"
                >
                  Join as an Edupreneur
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={scrollToModels}
                  className="w-full sm:w-auto text-slate-600 hover:text-navy h-12 px-4 rounded-xl font-semibold text-sm"
                >
                  Explore Models
                </Button>
              </div>

              {/* Hero Trust Bar */}
              <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-slate-200/80 max-w-lg">
                {[
                  { val: "3 Models", label: "LOM · LAM · Edupreneur" },
                  { val: "CMS + APS", label: "Dedicated Portals" },
                  { val: "Direct", label: "Bank Payout Support" },
                ].map((s) => (
                  <div key={s.val}>
                    <p className="text-sm sm:text-base font-extrabold text-navy">{s.val}</p>
                    <p className="text-[11px] text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Layered Workspace Showcase Visual */}
            <div className="lg:col-span-6 relative">
              <div className="bg-gradient-to-br from-[#441014] via-[#5a141b] to-[#2e090c] text-white rounded-3xl p-5 sm:p-6 shadow-2xl shadow-[#441014]/25 border border-white/10">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-300">
                    Partner Growth Ecosystem
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                    Verified Flow
                  </span>
                </div>

                {/* Mini Pipeline Bars */}
                <div className="space-y-3 mb-5">
                  {[
                    { label: "Lead Capture (CMS)", width: "92%", tag: "Tracked" },
                    { label: "Counseling & EMI Support", width: "78%", tag: "Assisted" },
                    { label: "Application Processing (APS)", width: "68%", tag: "Live Status" },
                    { label: "Eligible Payout Settlement", width: "60%", tag: "Direct Bank" },
                  ].map((bar) => (
                    <div key={bar.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-200 font-medium">{bar.label}</span>
                        <span className="text-[11px] font-semibold text-rose-300">{bar.tag}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-crimson to-rose-400"
                          style={{ width: bar.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Dual Chips */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href="https://cms.comparedegree.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <LayoutDashboard className="h-4 w-4 text-rose-300" />
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                    </div>
                    <p className="text-xs font-bold mt-2">CMS Portal</p>
                    <p className="text-[10px] text-slate-300">Free Offline &amp; Counselor CRM</p>
                  </a>
                  <a
                    href="https://aps.comparedegree.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded-2xl bg-white/8 hover:bg-white/14 border border-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <FileCheck2 className="h-4 w-4 text-emerald-300" />
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                    </div>
                    <p className="text-xs font-bold mt-2">APS Portal</p>
                    <p className="text-[10px] text-slate-300">Admission Tracking</p>
                  </a>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-navy/70">
                <TrendingUp className="h-4 w-4 text-crimson" />
                <span>Your Network. Your Business. Our Support.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARTNER — 8 PREMIUM CARDS */}
      <section className="py-12 sm:py-20 bg-[#f8f9fb]">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2">
              Why Partner With Us
            </p>
            <h2 className="heading-2 mb-2.5">
              More Than Payouts. A Complete Growth Ecosystem.
            </h2>
            <p className="text-body">
              Technology, operational assistance, counseling, and marketing resources
              built to help partners convert faster and operate smoothly.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {ECOSYSTEM_FEATURES.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group relative bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-2xs hover:shadow-xl hover:border-crimson/35 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-crimson to-[#441014] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  <div className="flex items-start justify-between mb-3.5">
                    <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-crimson-50 text-crimson group-hover:bg-gradient-to-br group-hover:from-[#441014] group-hover:to-crimson group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-300 group-hover:text-crimson/40">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-base font-bold text-navy mb-1.5 leading-snug">
                    {f.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 PARTNERSHIP MODELS */}
      <section id="partnership-models" className="scroll-mt-20 py-14 sm:py-24 bg-white border-y border-slate-200">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2">
              Partnership Models
            </p>
            <h2 className="heading-2 mb-2.5">Choose Your Partnership Model</h2>
            <p className="text-body">
              Select the model tailored to your strengths—lead generation,
              end-to-end admissions, or independent counseling.
            </p>
          </div>

          <div className="md:hidden">
            <MobileRollerCarousel
              items={modelCards}
              renderItem={(m) => renderModelCard(m)}
              getKey={(m) => m.id}
              ariaLabelPrefix="partnership model"
            />
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {modelCards.map((m) => renderModelCard(m))}
          </div>
        </div>
      </section>

      {/* DARK HIGH-IMPACT EDUPRENEUR NETWORK & INCOME JOURNEY */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-[#441014] via-[#3a0d11] to-[#26070a] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-crimson/25 blur-3xl" />
        <div className="container-main relative z-10 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-rose-100 text-xs font-bold mb-4">
                Independent Counselor Opportunity
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-3">
                Your Student Network Can Keep Creating Opportunities.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
                Build Your Network. Create More Opportunities. Grow Your Income.
                Expand your earning potential through referrals, alumni, and personal
                student networks without running a full consultancy office.
              </p>
              <Button
                type="button"
                onClick={() => scrollToApply("EDUPRENEUR")}
                className="bg-crimson hover:bg-crimson-dark text-white font-bold h-11 px-6 rounded-xl"
              >
                Become an Edupreneur Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white/6 border border-white/10 rounded-3xl p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-rose-300 mb-4">
                  Who Can Become an Edupreneur?
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUPRENEUR_PROFILES.map((p) => (
                    <span
                      key={p}
                      className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/10 text-xs sm:text-sm font-medium text-white"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Income Journey Strip */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-bold">
              {INCOME_JOURNEY.map((step, i) => (
                <div key={step} className="inline-flex items-center gap-2 sm:gap-3">
                  <span
                    className={`px-3.5 py-2 rounded-xl border ${
                      i === INCOME_JOURNEY.length - 1
                        ? "bg-crimson border-crimson text-white shadow-md"
                        : "bg-white/8 border-white/15 text-slate-100"
                    }`}
                  >
                    {step}
                  </span>
                  {i < INCOME_JOURNEY.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-rose-300 shrink-0" />
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-slate-400 mt-4 max-w-2xl mx-auto">
              Important: Compare Degree does not guarantee passive, recurring, or fixed
              earnings. Actual payouts depend on eligible verified admissions, university
              terms, and the executed partner agreement.
            </p>
          </div>
        </div>
      </section>

      {/* CMS & APS REALISTIC DASHBOARD SHOWCASE */}
      <section className="py-14 sm:py-20 bg-[#f8f9fb]">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2">
              Technology &amp; Operations
            </p>
            <h2 className="heading-2 mb-2.5">
              You Focus on Growth. We Power the Operations.
            </h2>
            <p className="text-body">
              Dedicated CMS and APS portals keep leads, follow-ups, documents, and
              admissions crystal clear.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* CMS Window */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/60 flex flex-col justify-between">
              <div>
                <div className="px-5 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">cms.comparedegree.com</span>
                  <Users className="h-4 w-4 text-navy" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-navy">CMS — Partner CRM Portal</h3>
                  <p className="text-xs text-slate-500 mb-4">Manage offline leads and counselor lead management for free, in one place.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {["Total Leads", "New Leads", "Follow-ups", "Interested Students", "Applications", "Admissions"].map((k) => (
                      <div key={k} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-navy">
                        {k}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <a
                  href="https://cms.comparedegree.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-[#441014] hover:bg-[#5b171d] text-white text-xs font-bold transition-colors"
                >
                  Login to CMS <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* APS Window */}
            <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/60 flex flex-col justify-between">
              <div>
                <div className="px-5 py-3 bg-[#fff5f6] border-b border-rose-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-crimson">aps.comparedegree.com</span>
                  <Building2 className="h-4 w-4 text-crimson" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-extrabold text-navy">APS — Admission Processing System</h3>
                  <p className="text-xs text-slate-500 mb-4">Simplify Admission Operations with Full Visibility.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {["Applications Received", "Documents Pending", "Under Review", "Admission Confirmed", "Processing Status", "Live Updates"].map((k) => (
                      <div key={k} className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 text-xs font-bold text-navy">
                        {k}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <a
                  href="https://aps.comparedegree.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white text-xs font-bold transition-colors"
                >
                  Login to APS <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-5">
            Portal credentials are provided only after partner onboarding, agreement completion, and document verification.
          </p>
        </div>
      </section>

      {/* TRANSPARENCY & ONBOARDING */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="container-main space-y-14">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#fff5f6] to-white border border-crimson/20">
              <div className="h-11 w-11 rounded-xl bg-crimson text-white flex items-center justify-center mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-extrabold text-navy mb-3">Faster Payouts</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Defined payout policies & structured verification",
                  "Clear settlement processes directly to your bank account",
                  "Payout status visibility where supported",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-rose-50 to-white border border-rose-200/70">
              <div className="h-11 w-11 rounded-xl bg-[#441014] text-white flex items-center justify-center mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-extrabold text-navy mb-3">Transparency in Admissions</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Clear application status & defined milestones",
                  "Document status visibility and tracking",
                  "Dedicated support for admission-related queries",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2">
                How It Starts
              </p>
              <h2 className="heading-2 mb-2">Partner Onboarding Process</h2>
              <p className="text-body">
                Seven clear steps from application to active partnership.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {ONBOARDING_STEPS.map((st, idx) => (
                <div
                  key={st.title}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-md hover:border-crimson/30 transition-all"
                >
                  <span className="h-8 w-8 rounded-xl bg-crimson-50 text-crimson text-xs font-extrabold inline-flex items-center justify-center mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-navy mb-1 leading-snug">{st.title}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={() => scrollToApply("LAM")}
                className="p-5 rounded-2xl bg-gradient-to-br from-[#441014] to-crimson text-white text-left flex flex-col justify-between shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-rose-200">
                  Start Today
                </span>
                <div className="mt-4">
                  <p className="text-sm font-extrabold">Submit Application</p>
                  <p className="text-xs text-rose-100 inline-flex items-center gap-1 mt-1">
                    Apply now <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 INTERACTIVE APPLICATION FORMS */}
      <PartnerApplicationForms
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
      />

      {/* ALREADY OUR PARTNER — PORTALS */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="container-main">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-extrabold text-navy mb-2">
              Already Our Partner? Access Your Portals.
            </h2>
            <p className="text-sm text-slate-600">
              Sign in directly to your external Compare Degree partner systems.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-base font-bold text-navy flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-crimson" /> CMS — Partner CRM Portal
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Manage offline leads and counselor lead management for free.
                </p>
              </div>
              <a
                href="https://cms.comparedegree.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-[#441014] hover:bg-[#5b171d] text-white text-xs font-bold"
              >
                Login to CMS <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-base font-bold text-navy flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-crimson" /> APS — Admission Processing Portal
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Manage admission processing and track application progress.
                </p>
              </div>
              <a
                href="https://aps.comparedegree.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-crimson hover:bg-crimson-dark text-white text-xs font-bold"
              >
                Login to APS <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="py-12 sm:py-16 bg-[#f8f9fb] border-t border-slate-200">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="heading-2 mb-2">Frequently Asked Questions</h2>
            <p className="text-body">Everything you need to know about partnering with Compare Degree.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-2.5">
            {initialFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item._id || item.question}
                  className={`rounded-2xl border bg-white overflow-hidden transition-colors ${
                    isOpen ? "border-crimson/40 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-navy">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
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
                        <p className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.answer}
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

      {/* FINAL CONVERSION CTA */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-br from-[#441014] via-[#340c12] to-[#240609] text-white text-center overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-crimson/25 blur-3xl" />
        <div className="container-main relative z-10 max-w-3xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Your Education Network Has Potential. Let&apos;s Build Something Bigger.
          </h2>
          <p className="text-sm sm:text-base text-rose-100/85 mb-8">
            Choose your partnership model, submit your application, and connect with
            our Authorised Relationship Manager.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              type="button"
              onClick={() => scrollToApply("LOM")}
              className="w-full sm:w-auto bg-white text-[#441014] hover:bg-rose-50 font-bold h-12 px-6 rounded-xl shadow-lg"
            >
              Apply as LOM Partner
            </Button>
            <Button
              type="button"
              onClick={() => scrollToApply("LAM")}
              className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-white font-bold h-12 px-6 rounded-xl shadow-lg"
            >
              Apply as LAM Partner
            </Button>
            <Button
              type="button"
              onClick={() => scrollToApply("EDUPRENEUR")}
              className="w-full sm:w-auto bg-white text-[#441014] hover:bg-rose-50 font-bold h-12 px-6 rounded-xl shadow-lg cursor-pointer"
            >
              Become an Edupreneur
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
