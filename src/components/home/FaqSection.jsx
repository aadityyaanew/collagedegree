"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";

export const HOME_FAQS = [
  {
    question: "How does Compare Degree help me choose the right university?",
    answer:
      "Compare Degree lets you compare UGC-approved online universities side by side on fees, accreditations, placements, syllabus, and student reviews—so you can make a confident decision in minutes instead of weeks.",
  },
  {
    question: "Are the online degrees listed on Compare Degree UGC-approved?",
    answer:
      "Yes. We only list universities and online degree programs that are recognized by UGC-DEB and hold valid accreditations such as NAAC or AICTE approval.",
  },
  {
    question: "Is there any fee to use Compare Degree or talk to a counsellor?",
    answer:
      "No. Comparing universities, exploring course details, and booking a counselling session through Compare Degree are completely free for students.",
  },
  {
    question: "Are online degrees valid for jobs and higher studies?",
    answer:
      "Yes. According to UGC regulations, online degrees from UGC-entitled universities are equivalent to regular on-campus degrees and are valid for private sector jobs, government exams, and further education.",
  },
  {
    question: "Can I compare more than two colleges at the same time?",
    answer:
      "Absolutely. You can select multiple universities on the Compare page to evaluate their total fees, EMI options, duration, placements, and approvals together in one view.",
  },
  {
    question: "Do universities offer EMI or scholarship options?",
    answer:
      "Most partner universities offer flexible no-cost EMI plans and semester-wise payment options, along with scholarships for merit, defense personnel, and working professionals. Our counsellors can share the exact offers available for your chosen course.",
  },
  {
    question: "How are classes and exams conducted for online degrees?",
    answer:
      "Classes are delivered through a mix of live interactive sessions and recorded lectures on the university's LMS portal so you can learn at your own pace. Semester exams are typically conducted online with remote proctoring or at designated exam centers.",
  },
  {
    question: "Can working professionals pursue these online degrees?",
    answer:
      "Yes. Online degree programs are specifically designed for working professionals, with flexible weekend live classes, recorded lectures, and self-paced study material so you don't need to take a career break.",
  },
  {
    question: "Do online degree universities provide placement assistance?",
    answer:
      "Many top online universities offer dedicated career support including resume workshops, mock interviews, LinkedIn profile reviews, and access to virtual job fairs and hiring partner networks.",
  },
  {
    question: "Will my degree certificate mention the word 'Online'?",
    answer:
      "As per UGC guidelines, the mode of learning (Online) may be mentioned on the transcript or certificate, but the degree carries the exact same legal recognition and academic weight as a regular on-campus degree from that university.",
  },
  {
    question: "What documents are required to apply for an online degree?",
    answer:
      "Typically you need your 10th and 12th mark sheets (plus graduation mark sheets for PG programs), a valid government ID (Aadhaar/PAN/Passport), and a passport-sized photograph. Some universities may also ask for work experience proof for executive programs.",
  },
  {
    question: "How long does the admission process take?",
    answer:
      "Most online university admissions are completed within 24 to 72 hours after document submission and fee payment, with no entrance exam required for the majority of UG and PG programs.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <SectionWrapper id="faq" className="section-padding bg-white">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-3">Frequently Asked Questions</h2>
          <p className="text-body max-w-xl mx-auto">
            Quick answers to common questions about online degrees, approvals,
            and comparing universities.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-crimson/30 bg-crimson-50/40"
                    : "border-slate-200/90 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-navy leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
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
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 sm:px-6 text-sm text-slate-600 leading-relaxed">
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
    </SectionWrapper>
  );
}
