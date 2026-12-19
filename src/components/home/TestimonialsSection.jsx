"use client";

import SectionWrapper from "@/components/shared/SectionWrapper";
import TestimonialCard from "@/components/shared/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection({
  testimonialList = testimonials,
}) {
  const half = Math.ceil(testimonialList.length / 2);
  const topRow = testimonialList;
  const bottomRow = [
    ...testimonialList.slice(half),
    ...testimonialList.slice(0, half),
  ];

  return (
    <SectionWrapper className="section-padding bg-slate-50">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-3">What Students Say</h2>
          <p className="text-body max-w-xl mx-auto">
            Thousands of students have used Compare Degree to make smarter
            decisions.
          </p>
        </div>

        {/* Dual Opposite-Direction Marquee */}
        <div className="relative overflow-hidden w-full -mx-4 px-4 sm:mx-0 sm:px-0 py-2 space-y-5 sm:space-y-6">
          {/* Fading Edges for smooth entry/exit */}
          <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          {/* Row 1: Right to Left */}
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 sm:gap-6 px-2">
            {[...topRow, ...topRow].map((t, i) => (
              <div
                key={`top-${t.id}-${i}`}
                className="w-[280px] sm:w-[340px] lg:w-[370px] shrink-0 transform-gpu"
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>

          {/* Row 2: Left to Right */}
          <div
            className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 sm:gap-6 px-2"
            style={{ animationDirection: "reverse" }}
          >
            {[...bottomRow, ...bottomRow].map((t, i) => (
              <div
                key={`bottom-${t.id}-${i}`}
                className="w-[280px] sm:w-[340px] lg:w-[370px] shrink-0 transform-gpu"
              >
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
