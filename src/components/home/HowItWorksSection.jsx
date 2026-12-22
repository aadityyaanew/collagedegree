"use client";

import { motion } from "framer-motion";
import { Search, BarChart3, GraduationCap } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";

const defaultSteps = [
  {
    number: "01",
    title: "Search",
    description:
      "Find any college or course from our curated database of recognised institutions across India.",
    icon: Search,
  },
  {
    number: "02",
    title: "Compare",
    description:
      "Place colleges side by side and compare fees, placements, rankings, and facilities.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Decide",
    description:
      "Make a confident, data-driven decision about your higher education journey.",
    icon: GraduationCap,
  },
];

export default function HowItWorksSection({ steps = defaultSteps }) {
  return (
    <SectionWrapper className="section-padding bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-20 w-80 h-80 bg-rose-500/20 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-20 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"
      />
      <div className="container-main relative z-10">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-200 mb-2">
            Simple 3-Step Process
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-rose-100/80 max-w-xl mx-auto">
            Three simple steps to find and compare the right college for you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.06, duration: 0.35, ease: "easeOut" }}
              className="text-center rounded-2xl bg-white/8 border border-white/15 backdrop-blur-sm p-5 sm:p-6 transform-gpu"
            >
              <div className="relative inline-flex mb-3 sm:mb-4">
                <div className="h-12 w-12 rounded-2xl bg-white text-[#4A0D16] flex items-center justify-center shadow-lg">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-crimson border border-white/30 text-white text-[10px] font-extrabold flex items-center justify-center">
                  {step.number.replace("0", "")}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mb-1.5">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-rose-100/80 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
