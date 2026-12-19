"use client";

import { motion } from "framer-motion";
import { Headphones, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { openLeadModal } from "@/components/shared/LeadPopupModal";

const perks = [
  "Unbiased fee & placement comparison",
  "UGC-approved university shortlist",
  "Personalized EMI & scholarship guidance",
];

export default function ContactSection() {
  return (
    <SectionWrapper
      id="contact"
      className="section-padding bg-crimson-50/60 border-y border-crimson/15 relative"
    >
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-crimson text-xs font-semibold mb-4 border border-crimson/20">
              <Headphones className="h-3.5 w-3.5" />
              <span>100% Free 1-on-1 Counselling</span>
            </div>

            <h2 className="heading-2 mb-3">Talk to your Career Advisor</h2>

            <p className="text-body max-w-xl mx-auto lg:mx-0 mb-6">
              Need help comparing colleges, understanding fee structures, or
              choosing the right degree? Get a personalized callback from our
              senior counselor.
            </p>

            <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2.5 text-sm text-slate-700 font-medium">
              {perks.map((perk) => (
                <li key={perk} className="inline-flex items-center justify-center lg:justify-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-crimson shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right CTA Area */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-sm bg-white border border-crimson/15 rounded-2xl p-6 text-center shadow-xs">
              <p className="text-sm font-semibold text-navy mb-1">
                Ready to find your best-fit university?
              </p>
              <p className="text-xs text-slate-500 mb-5 flex items-center justify-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                Average callback time: under 15 minutes
              </p>

              <button
                type="button"
                onClick={openLeadModal}
                className="inline-flex items-center justify-center gap-2.5 px-6 h-12 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm sm:text-base shadow-xs transition-all active:scale-98 cursor-pointer touch-manipulation w-full"
              >
                <span>Book Free Session</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-[11px] text-slate-400 mt-3">
                No spam &middot; Zero hidden fees &middot; Completely free
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
