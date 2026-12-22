import Link from "next/link";
import {
  Calculator,
  Percent,
  TrendingUp,
  ShieldCheck,
  CheckSquare,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const HUB_ITEMS = [
  {
    id: "emi",
    title: "EMI Calculator",
    badge: "No-Cost & Loan",
    description:
      "Estimate monthly tuition payments with upfront down payment and 6–36 month tenure options.",
    icon: Calculator,
    href: "/tools?tab=emi",
    cta: "Calculate EMI",
  },
  {
    id: "cgpa",
    title: "CGPA Converter",
    badge: "UG & PG Check",
    description:
      "Convert 10-point CGPA or 4.0 GPA to percentage instantly and check UG/PG passing eligibility.",
    icon: Percent,
    href: "/tools?tab=cgpa",
    cta: "Convert Score",
  },
  {
    id: "roi",
    title: "ROI Calculator",
    badge: "Payback Period",
    description:
      "Compare tuition cost against your target annual salary growth to estimate break-even months.",
    icon: TrendingUp,
    href: "/tools?tab=roi",
    cta: "Estimate ROI",
  },
  {
    id: "verify",
    title: "Eligibility & Verify",
    badge: "10+2 & Diploma",
    description:
      "Check UG/PG eligibility (including 3-year State Tech. Diploma) and verify university records.",
    icon: ShieldCheck,
    href: "/tools?tab=verify",
    cta: "Check Eligibility",
  },
  {
    id: "checklist",
    title: "Admission Checklist",
    badge: "7 Safety Checks",
    description:
      "Tick off UGC-DEB entitlement, hidden fees, exam pattern, and refund terms before enrolling.",
    icon: CheckSquare,
    href: "/tools?tab=checklist",
    cta: "Open Checklist",
  },
];

export default function SmartHubSection() {
  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F7] border-y border-rose-100/70">
      <div className="container-main">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-rose-200/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-crimson mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Free Smart Hub
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight leading-tight">
              Plan Smarter Before You{" "}
              <span className="text-crimson">Choose a Degree</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Use our interactive calculators, eligibility checker, and safety
              checklist to make confident online education decisions.
            </p>
          </div>

          <Link
            href="/tools"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 h-10 rounded-xl bg-gradient-to-r from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white text-xs sm:text-sm font-bold shadow-sm hover:opacity-95 transition-opacity shrink-0"
          >
            <span>Explore Smart Hub</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HUB_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-crimson/40 hover:shadow-lg hover:shadow-crimson/5 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-100 text-crimson flex items-center justify-center shrink-0 transition-colors group-hover:bg-crimson group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-navy group-hover:text-crimson transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-crimson">
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
