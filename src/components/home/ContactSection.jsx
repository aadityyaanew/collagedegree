"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { openLeadModal } from "@/components/shared/LeadPopupModal";

const perks = [
  "Unbiased fee & placement comparison",
  "UGC-approved university shortlist",
  "Personalized EMI & scholarship guidance",
];

export default function ContactSection() {
  return (
    <SectionWrapper id="contact" className="py-16 sm:py-24 bg-crimson-50/60">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-crimson text-xs font-bold uppercase tracking-wider mb-4">
              <Headphones className="h-4 w-4" />
              <span>100% Free 1-on-1 Counselling</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy leading-[1.1] mb-4">
              Talk to your Career Advisor
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6">
              Need help comparing colleges, understanding fee structures, or
              choosing the right degree? Connect with our senior counselor for
              honest, personalized advice.
            </p>

            <ul className="space-y-2.5 max-w-md mx-auto lg:mx-0 mb-8">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center justify-center lg:justify-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 text-crimson shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-8 text-left">
              <div>
                <p className="text-xl font-extrabold text-navy leading-none">
                  &lt; 15 min
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Avg. Callback Time
                </p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-navy leading-none">
                  50,000+
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Students Guided
                </p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-navy leading-none">
                  ₹0 Fee
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Always Free
                </p>
              </div>
            </div>
          </div>

          {/* Right Open Actions (No Box / No Border) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-sm space-y-3.5 text-center">
              <div className="mb-2">
                <h3 className="text-lg font-bold text-navy">
                  Ready to find your best-fit university?
                </h3>
                <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-crimson" />
                  Average callback time: under 15 minutes
                </p>
              </div>

              {/* Premium Borderless Contact & WhatsApp Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+918377959878"
                  className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm shadow-md shadow-navy/15 hover:shadow-lg transition-all active:scale-98"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Contact Us</span>
                </a>
                <a
                  href="https://wa.me/918377959878?text=Hi%2C%20I%20would%20like%20free%20counselling%20from%20Compare%20Degree."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all active:scale-98"
                >
                  <svg
                    className="h-4.5 w-4.5 fill-white shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>Chat Us</span>
                </a>
              </div>

              <button
                type="button"
                onClick={openLeadModal}
                className="inline-flex items-center justify-center gap-2 px-6 h-13 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-bold text-sm sm:text-base shadow-md shadow-crimson/20 hover:shadow-lg transition-all active:scale-98 cursor-pointer touch-manipulation w-full"
              >
                <span>Book Free Session</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-xs text-slate-500 pt-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                <span>No spam &middot; Zero hidden fees &middot; 100% free</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
