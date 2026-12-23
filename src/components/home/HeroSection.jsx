"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Star,
  Compass,
  ArrowRight,
  ArrowLeftRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/shared/SearchBar";
import HeroBookingWidget from "./HeroBookingWidget";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] },
  }),
};

const QUICK_DEGREES = [
  { label: "Online MBA", href: "/courses/mba" },
  { label: "Online BBA", href: "/courses/bba" },
  { label: "Online BCA", href: "/courses/bachelor-of-computer-applications" },
  { label: "Online MCA", href: "/courses/master-of-computer-applications" },
  { label: "Online B.Com", href: "/courses/bachelor-of-commerce" },
];

const HERO_POINTS = [
  "Compare Fees & Semesters",
  "UGC-DEB Recognised Focus",
  "No-Cost EMI Insights",
  "Placement Assistance",
];

const TICKER_ITEMS = [
  "UGC-DEB Recognised Universities",
  "Side-by-Side Fee Comparison",
  "Placement Assistance",
  "No-Cost EMI Insights",
  "IIM & IIT Online Programs",
  "100% Free Expert Guidance",
];

export default function HeroSection() {
  return (
    <>
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          MOBILE LAYOUT (< lg)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="lg:hidden relative bg-[#FAF7F7] border-b border-slate-200/80 z-10 overflow-x-clip">
        {/* Atmospheric Photo Header */}
        <div className="relative z-30 bg-[#24070B] px-4 pt-6 pb-11 text-white">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src="/hero-campus-bg.jpg"
              alt="Modern Indian university campus architecture"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#1B0507]/85 via-[#2B070B]/80 to-[#1B0507]/95"
            />
          </div>

          <div className="relative z-10 space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold text-rose-100">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <span className="font-bold text-white">4.9/5</span>
              <span className="text-white/40">•</span>
              <span>50,000+ Students Guided</span>
            </div>

            <p className="text-[25px] sm:text-[30px] font-extrabold tracking-tight leading-[1.14] text-white">
              Compare Online Universities
              <span className="block text-rose-200 mt-0.5">
                &amp; Degree Programs in India
              </span>
            </p>

            <p className="text-[13px] text-rose-100/85 leading-relaxed max-w-md">
              Compare fees, eligibility, approvals, and placement assistance
              side by side before you apply.
            </p>

            <div className="relative z-40 pt-1 text-navy">
              <SearchBar variant="hero" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {QUICK_DEGREES.map((deg) => (
                <Link
                  key={deg.href}
                  href={deg.href}
                  className="px-2.5 py-1 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-[11px] font-semibold text-white backdrop-blur-xs transition-colors"
                >
                  {deg.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Overlapping Booking Card & Primary Guide CTA */}
        <div className="relative z-10 -mt-5 px-3.5 pb-6 space-y-3">
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-navy/8 p-4">
            <HeroBookingWidget mobileInline />
          </div>
          <Link
            href="/course-finder"
            className="flex items-center justify-center gap-2 w-full h-11 rounded-2xl bg-white border border-crimson/25 text-sm font-bold text-crimson shadow-xs hover:bg-rose-50 active:scale-[0.98] transition-all"
          >
            <Compass className="h-4 w-4 shrink-0" />
            <span>Guide me for course and college</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          DESKTOP LAYOUT (lg+)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="hidden lg:flex flex-col relative overflow-x-clip bg-[#1D0508] text-white z-20">
        {/* Background Layer (clipped independently so search dropdown can overflow cleanly) */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle Ken Burns Animated Editorial Campus Background */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.06 }}
            transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="absolute inset-0"
          >
            <Image
              src="/hero-campus-bg.jpg"
              alt="Modern Indian university campus atrium and library"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Rich Brand Scrim for Effortless Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A0406]/95 via-[#2C080E]/82 to-[#0F172A]/62" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0406]/85 via-transparent to-[#1A0406]/35" />
        </div>

        {/* Main Above-the-Fold Content */}
        <div className="container-main relative z-10 py-10 xl:py-14">
          <div className="grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            {/* Left Column: Editorial Headline + Discovery */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              className="lg:col-span-7 flex flex-col justify-center min-w-0"
            >
              {/* Minimal Credibility Line */}
              <motion.div
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2.5 mb-5 text-xs font-medium text-rose-100/90"
              >
                <div className="flex -space-x-2 items-center shrink-0">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="relative h-6 w-6 rounded-full overflow-hidden ring-2 ring-[#2C080E]"
                    >
                      <Image
                        src={`/avatars/avatar-${n}.jpg`}
                        alt="Compare Degree student"
                        fill
                        sizes="24px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-white">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  4.9/5
                </span>
                <span className="text-white/35">|</span>
                <span>Trusted by 50,000+ learners across India</span>
              </motion.div>

              {/* Single Primary SEO H1 */}
              <motion.h1
                variants={fadeUp}
                custom={1}
                className="text-[40px] xl:text-[48px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white mb-4 max-w-2xl"
              >
                <span className="block">Compare Online Universities</span>
                <span className="block text-rose-200 mt-1">
                  &amp; Degree Programs in India
                </span>
              </motion.h1>

              {/* Concise Subheading */}
              <motion.p
                variants={fadeUp}
                custom={2}
                className="text-[15px] xl:text-[17px] text-rose-50/85 font-normal leading-relaxed mb-6 max-w-xl"
              >
                Evaluate fees, eligibility, approvals, and career outcomes side
                by side — clear, unbiased guidance before you apply.
              </motion.p>

              {/* Elevated White Search Bar */}
              <motion.div
                variants={fadeUp}
                custom={3}
                className="relative z-40 mb-4 max-w-xl text-navy"
              >
                <SearchBar variant="hero" />
              </motion.div>

              {/* Quick Degree Links */}
              <motion.div
                variants={fadeUp}
                custom={4}
                className="flex flex-wrap items-center gap-2 mb-6"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-200/75 mr-1">
                  Popular:
                </span>
                {QUICK_DEGREES.map((deg) => (
                  <Link
                    key={deg.href}
                    href={deg.href}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-[#441014] border border-white/20 text-xs font-semibold text-white transition-all backdrop-blur-xs"
                  >
                    {deg.label}
                  </Link>
                ))}
              </motion.div>

              {/* Clean CTA Pair */}
              <motion.div
                variants={fadeUp}
                custom={5}
                className="flex flex-wrap items-center gap-3 mb-7"
              >
                <Button
                  asChild
                  className="bg-crimson hover:bg-crimson-dark text-white font-bold px-6 h-11 text-sm rounded-xl shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5 active:scale-98"
                >
                  <Link href="/course-finder">
                    <Compass className="mr-2 h-4 w-4 shrink-0" />
                    <span>Guide me for course and college</span>
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="font-semibold px-5 h-11 text-sm rounded-xl border-white/30 bg-white/10 hover:bg-white hover:text-navy text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 active:scale-98"
                >
                  <Link href="/compare">
                    <ArrowLeftRight className="mr-2 h-4 w-4 shrink-0" />
                    <span>Compare Colleges</span>
                  </Link>
                </Button>
              </motion.div>

              {/* Clean Inline Verification Points */}
              <motion.div
                variants={fadeUp}
                custom={6}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-rose-100/90 font-medium"
              >
                {HERO_POINTS.map((point) => (
                  <span key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    {point}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column: Single Elevated Counselling Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 xl:col-span-4 xl:col-start-9 text-navy"
            >
              <div className="rounded-[1.75rem] bg-white shadow-[0_28px_70px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/25 overflow-hidden">
                <HeroBookingWidget />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Automated Continuous Value Ticker */}
        <div className="relative z-10 border-t border-white/12 bg-black/30 backdrop-blur-sm py-3 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-8 whitespace-nowrap w-max"
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-rose-100/85 tracking-wide"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
