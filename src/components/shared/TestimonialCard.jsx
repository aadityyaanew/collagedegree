import { Quote } from "lucide-react";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.initials || getInitials(testimonial.name);

  return (
    <div className="relative bg-white border border-slate-200/80 rounded-2xl p-6 h-full flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200">
      <Quote className="h-7 w-7 text-crimson/15 fill-crimson/15 absolute top-5 right-5 pointer-events-none" />

      <p className="text-sm text-slate-700 leading-relaxed mb-6 pr-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <div className="h-10 w-10 rounded-full shrink-0 bg-gradient-to-br from-rose-500 to-crimson-dark flex items-center justify-center text-white text-xs font-bold tracking-wide shadow-xs">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-navy leading-snug truncate">
            {testimonial.name}
          </p>
          <p className="text-xs text-slate-500 truncate">
            {testimonial.course} &middot; {testimonial.college}
          </p>
        </div>
      </div>
    </div>
  );
}
