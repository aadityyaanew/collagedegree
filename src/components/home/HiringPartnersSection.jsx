"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, GraduationCap, TrendingUp } from "lucide-react";

const RECRUITER_ROWS = [
  [
    { name: "Amazon", logo: "/partners/amazon.jpg" },
    { name: "Infosys", logo: "/partners/infosys.webp" },
    { name: "Wipro", logo: "/partners/wipro.webp" },
  ],
  [
    { name: "TCS", logo: "/partners/tcs.png" },
    { name: "IBM", logo: "/partners/ibm.jpg" },
    { name: "Flipkart", logo: "/partners/flipkart.webp" },
  ],
  [
    { name: "Jio", logo: "/partners/jio.webp" },
    { name: "boAt", logo: "/partners/boat.png" },
    { name: "Adani", logo: "/partners/adani.webp" },
  ],
];

const OUTCOMES = [
  { icon: GraduationCap, label: "UGC-Approved Degrees" },
  { icon: Briefcase, label: "Career & Placement Support" },
  { icon: TrendingUp, label: "Industry-Relevant Skills" },
];

export default function HiringPartnersSection() {
  const wallRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -8 });

  const handleMouseMove = (e) => {
    const el = wallRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -(y * 16),
      rotateY: x * 18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 4, rotateY: -8 });
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200 overflow-hidden">
      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-3">
              Career Outcomes &amp; Hiring Networks
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-navy leading-[1.12] mb-4">
              Bridge the gap between education &amp; career
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Choose accredited online degrees designed to match real industry
              demand—so you graduate with skills employers actively look for.
            </p>

            <ul className="space-y-2.5 mb-8">
              {OUTCOMES.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-sm font-semibold text-navy"
                >
                  <span className="h-8 w-8 rounded-lg bg-crimson-50 text-crimson flex items-center justify-center shrink-0">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm sm:text-base transition-colors shadow-xs"
            >
              <span>Explore Job-Ready Degrees</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right 3D Perspective Recruiter Logo Wall */}
          <div className="lg:col-span-7">
            <div
              ref={wallRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative rounded-3xl bg-slate-50 border border-slate-200 p-5 sm:p-8 overflow-hidden"
            >
              {/* Subtle side fade masks */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-slate-50 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-slate-50 to-transparent z-10" />

              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="space-y-4"
                style={{
                  transformPerspective: 1000,
                  transformStyle: "preserve-3d",
                }}
              >
                {RECRUITER_ROWS.map((row, rowIdx) => (
                  <motion.div
                    key={rowIdx}
                    animate={{
                      x: rowIdx % 2 === 0 ? [0, -12, 0] : [-12, 0, -12],
                    }}
                    transition={{
                      duration: 8 + rowIdx * 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`grid gap-3.5 ${
                      row.length === 4
                        ? "grid-cols-2 sm:grid-cols-4"
                        : "grid-cols-3"
                    }`}
                  >
                    {row.map((company, idx) => (
                      <motion.div
                        key={`${company.name}-${rowIdx}-${idx}`}
                        drag
                        dragSnapToOrigin
                        dragElastic={0.35}
                        whileHover={{ scale: 1.05, zIndex: 30 }}
                        whileDrag={{
                          scale: 1.08,
                          zIndex: 40,
                          boxShadow: "0 20px 35px -10px rgba(15,23,42,0.22)",
                        }}
                        className="relative h-20 sm:h-24 bg-white rounded-2xl border border-slate-200/90 px-4 py-3 shadow-[0_10px_22px_-8px_rgba(15,23,42,0.12)] hover:border-crimson/40 transition-colors flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
                      >
                        <Image
                          src={company.logo}
                          alt={company.name}
                          width={140}
                          height={60}
                          draggable={false}
                          className="max-h-10 sm:max-h-12 w-auto max-w-full object-contain pointer-events-none select-none"
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </motion.div>

              <p className="text-[11px] text-slate-400 text-center mt-5 relative z-20">
                Move cursor or drag any logo &middot; Representative recruiter
                sectors; logos do not imply direct endorsement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
