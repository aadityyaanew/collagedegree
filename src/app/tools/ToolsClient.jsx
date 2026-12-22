"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  Percent,
  TrendingUp,
  ShieldCheck,
  CheckSquare,
  IndianRupee,
  ArrowRight,
  ExternalLink,
  Search,
  CheckCircle2,
  AlertTriangle,
  Info,
  Building2,
  GraduationCap,
  MapPin,
  RotateCcw,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const TOOL_TABS = [
  {
    id: "emi",
    label: "EMI Calculator",
    shortLabel: "EMI",
    icon: Calculator,
    desc: "Plan monthly tuition & no-cost EMI options",
  },
  {
    id: "cgpa",
    label: "CGPA Converter",
    shortLabel: "CGPA",
    icon: Percent,
    desc: "Convert CGPA or GPA to percentage instantly",
  },
  {
    id: "roi",
    label: "ROI Calculator",
    shortLabel: "ROI",
    icon: TrendingUp,
    desc: "Estimate fee payback & 3-year degree return",
  },
  {
    id: "verify",
    label: "Eligibility & Verify",
    shortLabel: "Verify",
    icon: ShieldCheck,
    desc: "Check UG/PG eligibility & university details",
  },
  {
    id: "checklist",
    label: "Admission Checklist",
    shortLabel: "Checklist",
    icon: CheckSquare,
    desc: "7 checks to complete before paying fees",
  },
];

const formatINR = (val) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(Number(val) || 0)));

/* ───────────────────────────────────────────────────────────────
   1. ONLINE DEGREE EMI CALCULATOR
─────────────────────────────────────────────────────────────── */
function EmiCalculatorTool({ courses }) {
  const defaultFee = courses.find((c) => c.slug === "mba")?.avgFees || 150000;
  const [selectedSlug, setSelectedSlug] = useState("mba");
  const [totalFee, setTotalFee] = useState(defaultFee);
  const [downPayment, setDownPayment] = useState(0);
  const [tenure, setTenure] = useState(24);
  const [isNoCost, setIsNoCost] = useState(true);
  const [interestRate, setInterestRate] = useState(11);

  const handleCourseChange = (slug) => {
    setSelectedSlug(slug);
    const match = courses.find((c) => c.slug === slug);
    if (match && match.avgFees > 0) {
      setTotalFee(match.avgFees);
      setDownPayment((prev) => Math.min(prev, match.avgFees));
    }
  };

  const results = useMemo(() => {
    const principal = Math.max(0, Number(totalFee) - Number(downPayment));
    const months = Math.max(1, Number(tenure));
    const annualRate = isNoCost ? 0 : Math.max(0, Number(interestRate));

    if (principal === 0) {
      return { principal: 0, monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
    }

    if (annualRate === 0) {
      const monthlyEmi = principal / months;
      return {
        principal,
        monthlyEmi,
        totalInterest: 0,
        totalPayable: principal,
      };
    }

    const r = annualRate / 12 / 100;
    const factor = Math.pow(1 + r, months);
    const monthlyEmi = (principal * r * factor) / (factor - 1);
    const totalPayable = monthlyEmi * months;
    const totalInterest = totalPayable - principal;

    return { principal, monthlyEmi, totalInterest, totalPayable };
  }, [totalFee, downPayment, tenure, isNoCost, interestRate]);

  const principalPct =
    results.totalPayable > 0
      ? (results.principal / results.totalPayable) * 100
      : 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Inputs */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-navy">
            Online Degree EMI Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Estimate monthly tuition payments using average course fees or your
            exact university quote.
          </p>
        </div>

        {/* Course Selector */}
        {courses.length > 0 && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Prefill Estimated Fee From Course (Optional)
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-navy outline-none focus:border-crimson focus:bg-white transition-colors"
            >
              <option value="custom">Custom Program Fee</option>
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortName} — {c.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-start gap-1.5">
              <Info className="h-3.5 w-3.5 text-crimson shrink-0 mt-0.5" />
              <span>
                Course fees shown are estimated averages, not exact fees.
                Actual tuition may vary from college to college.
              </span>
            </p>
          </div>
        )}

        {/* Total Fee */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Estimated Total Course Fee
            </label>
            <span className="text-sm font-extrabold text-crimson">
              {formatINR(totalFee)}
            </span>
          </div>
          <input
            type="range"
            min={20000}
            max={500000}
            step={5000}
            value={Math.min(500000, Math.max(20000, totalFee))}
            onChange={(e) => {
              setSelectedSlug("custom");
              setTotalFee(Number(e.target.value));
            }}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>₹20,000</span>
            <span>₹2,50,000</span>
            <span>₹5,00,000</span>
          </div>
        </div>

        {/* Down Payment */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Upfront / Down Payment
            </label>
            <span className="text-sm font-bold text-navy">
              {formatINR(downPayment)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(0, totalFee - 5000)}
            step={2500}
            value={Math.min(downPayment, Math.max(0, totalFee - 5000))}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />
        </div>

        {/* Tenure */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Repayment Tenure (Months)
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={120}
                value={tenure}
                onChange={(e) => {
                  const raw = e.target.value;
                  if (raw === "") {
                    setTenure("");
                    return;
                  }
                  const val = Math.max(1, Math.min(120, Math.round(Number(raw) || 1)));
                  setTenure(val);
                }}
                onBlur={() => {
                  if (!tenure || Number(tenure) < 1) setTenure(1);
                }}
                className="w-20 h-9 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm font-extrabold text-crimson text-center outline-none focus:border-crimson focus:bg-white"
                aria-label="Custom repayment tenure in months"
              />
              <span className="text-xs font-semibold text-slate-500">mo</span>
            </div>
          </div>

          <input
            type="range"
            min={1}
            max={60}
            step={1}
            value={Math.min(60, Math.max(1, Number(tenure) || 1))}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[6, 9, 12, 18, 24, 36].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setTenure(m)}
                className={`h-9 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  Number(tenure) === m
                    ? "bg-crimson text-white border-crimson shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:border-crimson/40"
                }`}
              >
                {m} mo
              </button>
            ))}
          </div>
        </div>

        {/* Plan Type */}
        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200/70">
            <button
              type="button"
              onClick={() => setIsNoCost(true)}
              className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isNoCost
                  ? "bg-white text-navy shadow-xs"
                  : "text-slate-500 hover:text-navy"
              }`}
            >
              No-Cost EMI (0%)
            </button>
            <button
              type="button"
              onClick={() => setIsNoCost(false)}
              className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !isNoCost
                  ? "bg-white text-navy shadow-xs"
                  : "text-slate-500 hover:text-navy"
              }`}
            >
              Standard Loan
            </button>
          </div>

          {!isNoCost && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Annual Interest Rate (p.a.)
                </label>
                <span className="text-sm font-bold text-navy">
                  {interestRate}%
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={20}
                step={0.5}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#8B1E1E] cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Results Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white p-6 shadow-lg">
        <div className="space-y-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-200/80">
              Estimated Monthly EMI
            </p>
            <p className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
              {formatINR(results.monthlyEmi)}
              <span className="text-sm font-semibold text-rose-200/80">
                {" "}
                / month
              </span>
            </p>
          </div>

          {/* Stacked Bar */}
          <div className="space-y-2">
            <div className="h-3 w-full rounded-full overflow-hidden bg-white/10 flex">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${principalPct}%` }}
              />
              <div
                className="h-full bg-rose-400 transition-all duration-300"
                style={{ width: `${100 - principalPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-rose-100/80">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Principal ({principalPct.toFixed(0)}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                Interest ({(100 - principalPct).toFixed(0)}%)
              </span>
            </div>
          </div>

          <div className="divide-y divide-white/10 rounded-xl bg-white/8 border border-white/12 px-4">
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">Loan / Financed Amount</span>
              <span className="font-bold">{formatINR(results.principal)}</span>
            </div>
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">Total Interest Payable</span>
              <span className="font-bold text-rose-200">
                {formatINR(results.totalInterest)}
              </span>
            </div>
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">Total Payable Amount</span>
              <span className="font-extrabold text-emerald-300">
                {formatINR(results.totalPayable)}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-rose-100/70 leading-relaxed flex items-start gap-1.5">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-200" />
            Illustrative estimate only. Actual EMI, processing fees, and
            no-cost EMI eligibility depend on the university and lending partner.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <Button
            asChild
            className="flex-1 bg-white text-[#2B070B] hover:bg-rose-50 font-bold rounded-xl h-10 text-xs"
          >
            <Link href="/compare">Compare Fees Side-by-Side</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold rounded-xl h-10 text-xs"
          >
            <Link href="/course-finder">Check EMI Plans</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────
   2. CGPA TO PERCENTAGE CONVERTER
─────────────────────────────────────────────────────────────── */
function CgpaConverterTool() {
  const [scale, setScale] = useState("9.5");
  const [cgpa, setCgpa] = useState("7.8");
  const [customFactor, setCustomFactor] = useState("10");

  const maxScore = scale === "4.0" ? 4 : 10;
  const numericCgpa = Number(cgpa);
  const valid =
    cgpa !== "" &&
    !Number.isNaN(numericCgpa) &&
    numericCgpa >= 0 &&
    numericCgpa <= maxScore;

  const multiplier =
    scale === "custom"
      ? Number(customFactor) || 10
      : scale === "4.0"
      ? 25
      : Number(scale);

  const percentage = valid ? Math.min(100, numericCgpa * multiplier) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-navy">
            CGPA to Percentage Converter
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Convert your CGPA or GPA score into an estimated percentage using
            standard Indian university multipliers.
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Conversion Scale
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: "9.5", label: "CBSE / × 9.5" },
              { id: "10", label: "10-Pt / × 10" },
              { id: "4.0", label: "4.0 GPA Scale" },
              { id: "custom", label: "Custom Factor" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setScale(item.id);
                  if (item.id === "4.0" && Number(cgpa) > 4) setCgpa("3.4");
                  if (item.id !== "4.0" && Number(cgpa) <= 4) setCgpa("7.8");
                }}
                className={`h-10 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  scale === item.id
                    ? "bg-crimson text-white border-crimson"
                    : "bg-white text-slate-700 border-slate-200 hover:border-crimson/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Enter CGPA / GPA (0 – {maxScore})
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max={maxScore}
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              placeholder={scale === "4.0" ? "e.g. 3.4" : "e.g. 7.8"}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-base font-bold text-navy outline-none focus:border-crimson focus:bg-white"
            />
          </div>

          {scale === "custom" && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                University Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="30"
                value={customFactor}
                onChange={(e) => setCustomFactor(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-base font-bold text-navy outline-none focus:border-crimson focus:bg-white"
              />
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#FAF7F7] border border-rose-200/70 p-4 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-navy mb-1">Common Conversion Note</p>
          <p>
            Formula applied:{" "}
            <strong className="text-crimson">
              Percentage = CGPA × {multiplier}
            </strong>
            . Always verify the exact conversion formula printed on the back of
            your university marksheet during admission.
          </p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white p-6 flex flex-col justify-between shadow-lg">
        <div className="space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-rose-200/80">
            Estimated Percentage
          </p>
          <p className="text-5xl font-black tracking-tight">
            {percentage !== null ? `${percentage.toFixed(2)}%` : "—"}
          </p>

          {percentage !== null ? (
            <div className="space-y-2.5">
              {/* UG Eligibility */}
              <div
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  percentage >= 35
                    ? "bg-emerald-500/15 border-emerald-300/30 text-emerald-100"
                    : "bg-amber-500/15 border-amber-300/30 text-amber-100"
                }`}
              >
                <p className="font-bold mb-0.5 flex items-center gap-1.5">
                  {percentage >= 35 ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                  )}
                  Online UG (BBA, BCA, B.Com, BA)
                </p>
                <p className="opacity-90">
                  {percentage >= 35
                    ? "Passing marks in 10+2 or a 3-year State Tech. University Diploma are eligible to apply (exact minimum % varies by university)."
                    : "Below 35% may not meet standard passing criteria. Check your board/university pass status before applying."}
                </p>
              </div>

              {/* PG Eligibility */}
              <div
                className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                  percentage >= 35
                    ? "bg-emerald-500/15 border-emerald-300/30 text-emerald-100"
                    : "bg-amber-500/15 border-amber-300/30 text-amber-100"
                }`}
              >
                <p className="font-bold mb-0.5 flex items-center gap-1.5">
                  {percentage >= 35 ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                  )}
                  Online PG (MBA, MCA, M.Com, MA)
                </p>
                <p className="opacity-90">
                  {percentage >= 35
                    ? "Passing marks in graduation from a recognised university are eligible to apply (exact minimum % varies by university)."
                    : "Below 35% may not meet standard passing criteria. Check your university's official pass status before applying."}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-rose-200/80">
              Enter a valid CGPA between 0 and {maxScore}.
            </p>
          )}
        </div>

        <Button
          asChild
          className="mt-6 w-full bg-white text-[#2B070B] hover:bg-rose-50 font-bold rounded-xl h-10 text-xs"
        >
          <Link href="/courses">Explore Eligible Degrees</Link>
        </Button>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────
   3. ONLINE DEGREE ROI CALCULATOR
─────────────────────────────────────────────────────────────── */
function RoiCalculatorTool({ courses }) {
  const defaultFee = courses.find((c) => c.slug === "mba")?.avgFees || 160000;
  const [selectedSlug, setSelectedSlug] = useState("mba");
  const [totalFee, setTotalFee] = useState(defaultFee);
  const [currentSalary, setCurrentSalary] = useState(400000);
  const [expectedSalary, setExpectedSalary] = useState(650000);

  const handleCourseChange = (slug) => {
    setSelectedSlug(slug);
    const match = courses.find((c) => c.slug === slug);
    if (match && match.avgFees > 0) setTotalFee(match.avgFees);
  };

  const annualGain = Math.max(0, expectedSalary - currentSalary);
  const monthlyGain = annualGain / 12;
  const paybackMonths =
    monthlyGain > 0 ? Math.ceil(totalFee / monthlyGain) : null;
  const threeYearNetGain = annualGain * 3 - totalFee;
  const threeYearRoi = totalFee > 0 ? (threeYearNetGain / totalFee) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-navy">
            Online Degree ROI Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Model your own expected salary progression against tuition cost to
            estimate break-even time.
          </p>
        </div>

        {courses.length > 0 && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Select Course
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-navy outline-none focus:border-crimson focus:bg-white"
            >
              <option value="custom">Custom Fee</option>
              {courses.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortName} — {c.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Estimated Total Degree Fee
            </label>
            <span className="text-sm font-extrabold text-crimson">
              {formatINR(totalFee)}
            </span>
          </div>
          <input
            type="range"
            min={30000}
            max={600000}
            step={10000}
            value={Math.min(600000, Math.max(30000, totalFee))}
            onChange={(e) => {
              setSelectedSlug("custom");
              setTotalFee(Number(e.target.value));
            }}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Current Annual Package (CTC)
            </label>
            <span className="text-sm font-bold text-navy">
              {formatINR(currentSalary)} / yr
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={2500000}
            step={25000}
            value={currentSalary}
            onChange={(e) => setCurrentSalary(Number(e.target.value))}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Target Annual Package After Degree
            </label>
            <span className="text-sm font-bold text-emerald-700">
              {formatINR(expectedSalary)} / yr
            </span>
          </div>
          <input
            type="range"
            min={150000}
            max={3500000}
            step={25000}
            value={expectedSalary}
            onChange={(e) => setExpectedSalary(Number(e.target.value))}
            className="w-full accent-[#8B1E1E] cursor-pointer"
          />
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white p-6 flex flex-col justify-between shadow-lg">
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-200/80">
              Estimated Payback Period
            </p>
            <p className="text-4xl font-black tracking-tight mt-1">
              {paybackMonths ? `${paybackMonths} Months` : "—"}
            </p>
          </div>

          <div className="divide-y divide-white/10 rounded-xl bg-white/8 border border-white/12 px-4">
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">Annual Salary Increase</span>
              <span className="font-bold text-emerald-300">
                +{formatINR(annualGain)}
              </span>
            </div>
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">3-Year Net Return</span>
              <span
                className={`font-bold ${
                  threeYearNetGain >= 0 ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {threeYearNetGain >= 0 ? "+" : ""}
                {formatINR(threeYearNetGain)}
              </span>
            </div>
            <div className="flex justify-between py-3 text-xs sm:text-sm">
              <span className="text-rose-100/80">3-Year Estimated ROI</span>
              <span className="font-extrabold">
                {threeYearRoi.toFixed(0)}%
              </span>
            </div>
          </div>

          <p className="text-[11px] text-rose-100/70 leading-relaxed flex items-start gap-1.5">
            <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-200" />
            Projection is based strictly on the salary figures you enter. Actual
            career outcomes depend on skills, prior experience, role, and
            employer.
          </p>
        </div>

        <Button
          asChild
          className="mt-6 w-full bg-white text-[#2B070B] hover:bg-rose-50 font-bold rounded-xl h-10 text-xs"
        >
          <Link href="/compare">Compare High-Value Universities</Link>
        </Button>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────
   4. ELIGIBILITY & UNIVERSITY APPROVAL CHECKER
─────────────────────────────────────────────────────────────── */
function EligibilityApprovalTool({ colleges }) {
  const [targetLevel, setTargetLevel] = useState("UG");
  const [qualification, setQualification] = useState("diploma");
  const [search, setSearch] = useState("");

  const eligibilityResult = useMemo(() => {
    if (targetLevel === "UG") {
      if (qualification === "12th" || qualification === "diploma") {
        return {
          eligible: true,
          title:
            qualification === "diploma"
              ? "Eligible via 3-Year State Technical University Diploma"
              : "Eligible via 10+2 (Class 12) Qualification",
          detail:
            "You meet the standard entry pathway for Online UG degrees including BBA, BCA, B.Com, and BA (individual university percentage and stream rules apply).",
        };
      }
      if (qualification === "graduate") {
        return {
          eligible: true,
          title: "Eligible (You Also Qualify for PG Degrees)",
          detail:
            "With a bachelor's degree you can apply for either a second UG degree or step directly into Online PG programmes (MBA, MCA, M.Com, MA).",
        };
      }
      return {
        eligible: false,
        title: "Not Yet Eligible for Degree Programmes",
        detail:
          "Online UG degrees require either a 10+2 pass from a recognised board or a 3-year Diploma from a State Technical University / Board of Technical Education.",
      };
    }

    if (qualification === "graduate") {
      return {
        eligible: true,
        title: "Eligible for Online Postgraduate (PG) Degrees",
        detail:
          "Most Online MBA, MA, M.Com, and MA JMC programmes accept any recognised bachelor's degree. Technical courses (MCA / MSc DS) may require Maths or a quantitative background.",
      };
    }
    if (qualification === "diploma" || qualification === "12th") {
      return {
        eligible: false,
        title: "Complete an Online UG Degree First",
        detail:
          "PG programmes require a recognised bachelor's degree. Your current qualification qualifies you for Online UG degrees like BBA, BCA, B.Com, or BA.",
      };
    }
    return {
      eligible: false,
      title: "Graduation Required for PG Degrees",
      detail:
        "Complete 10+2 or a 3-year State Technical University Diploma first, then progress through a UG degree into a PG programme.",
    };
  }, [targetLevel, qualification]);

  const filteredColleges = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return colleges.slice(0, 6);
    return colleges
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [colleges, search]);

  return (
    <div className="space-y-6">
      {/* Eligibility Checker */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-navy">
            UG / PG Eligibility Checker
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Instantly check whether your current qualification qualifies for
            online undergraduate or postgraduate degrees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Target Degree Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "UG", label: "UG (BBA, BCA, B.Com, BA)" },
                { id: "PG", label: "PG (MBA, MCA, M.Com, MA)" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTargetLevel(opt.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    targetLevel === opt.id
                      ? "bg-crimson text-white border-crimson"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-crimson/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Your Highest Qualification
            </label>
            <select
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm font-medium text-navy outline-none focus:border-crimson focus:bg-white"
            >
              <option value="below12">Below Class 12</option>
              <option value="12th">10+2 (Class 12) Pass</option>
              <option value="diploma">
                3-Year Diploma (State Technical University / BTE)
              </option>
              <option value="graduate">Bachelor&apos;s Degree (Graduate)</option>
            </select>
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 flex items-start gap-3 ${
            eligibilityResult.eligible
              ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
              : "bg-amber-50/80 border-amber-200 text-amber-950"
          }`}
        >
          {eligibilityResult.eligible ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="text-sm font-bold">{eligibilityResult.title}</p>
            <p className="text-xs opacity-90 mt-1 leading-relaxed">
              {eligibilityResult.detail}
            </p>
          </div>
        </div>
      </div>

      {/* University Approval Lookup */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-navy">
              University Record &amp; Official Approval Verification
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Inspect stored university credentials and cross-verify directly on
              official government portals.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://deb.ugc.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F7] border border-rose-200 text-[11px] font-bold text-crimson hover:bg-rose-50"
            >
              UGC-DEB Portal
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.ugc.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-bold text-navy hover:bg-slate-100"
            >
              UGC Official
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search university name or city..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-navy outline-none focus:border-crimson focus:bg-white"
          />
        </div>

        {filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredColleges.map((col) => (
              <Link
                key={col.id}
                href={`/colleges/${col.id}`}
                className="group p-4 rounded-xl border border-slate-200 hover:border-crimson/40 hover:bg-[#FAF7F7]/50 transition-all flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-crimson shrink-0" />
                    <p className="text-sm font-bold text-navy truncate group-hover:text-crimson transition-colors">
                      {col.name}
                    </p>
                  </div>
                  {(col.city || col.state) && (
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {[col.city, col.state].filter(Boolean).join(", ")}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {col.naacGrade && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                        NAAC: {col.naacGrade}
                      </span>
                    )}
                    {col.type && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-semibold text-slate-700">
                        {col.type}
                      </span>
                    )}
                    {col.coursesCount > 0 && (
                      <span className="px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-[10px] font-semibold text-crimson">
                        <GraduationCap className="h-2.5 w-2.5 inline mr-0.5" />
                        {col.coursesCount} courses
                      </span>
                    )}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-crimson shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 py-6 text-center">
            No matching university found in our directory. You can still verify
            any institution directly on the{" "}
            <a
              href="https://deb.ugc.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-crimson font-semibold underline"
            >
              official UGC-DEB portal
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────
   5. PRE-ADMISSION CHECKLIST
─────────────────────────────────────────────────────────────── */
const CHECKLIST_ITEMS = [
  {
    id: "ugc",
    title: "Verify current UGC-DEB entitlement on deb.ugc.ac.in",
    detail:
      "Confirm the exact online programme (not just the university name) is listed as entitled for the current academic session.",
  },
  {
    id: "fees",
    title: "Confirm total fees vs. semester fees & hidden charges",
    detail:
      "Check exam fees, registration fees, alumni/degree fees, and LMS charges separately before paying.",
  },
  {
    id: "eligibility",
    title: "Match official eligibility & conversion rules",
    detail:
      "Verify minimum aggregate percentage, stream requirements, or 3-year State Technical University Diploma acceptance.",
  },
  {
    id: "exams",
    title: "Understand examination & evaluation pattern",
    detail:
      "Check whether exams are online remote-proctored or centre-based, plus internal assignment weightage.",
  },
  {
    id: "lms",
    title: "Check LMS quality & live/recorded lecture balance",
    detail:
      "Ask about weekend class timings, mobile app access, recorded replay duration, and doubt-clearing support.",
  },
  {
    id: "refund",
    title: "Read cancellation & refund policy in writing",
    detail:
      "Ensure you receive official payment receipts directly in the university's name and review refund timelines.",
  },
  {
    id: "career",
    title: "Verify realistic placement assistance scope",
    detail:
      "Distinguish between resume/interview workshops, job portals, and actual campus-style placement drives.",
  },
];

function AdmissionChecklistTool() {
  const [checked, setChecked] = useState({});

  const toggle = (id) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const doneCount = CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-navy">
            Pre-Admission Safety Checklist
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Tick off these 7 essential verifications before enrolling in any
            online degree programme.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setChecked({})}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-crimson transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Progress Bar */}
      <div className="rounded-xl bg-[#FAF7F7] border border-rose-200/70 p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-navy">
            Readiness Progress: {doneCount} / {CHECKLIST_ITEMS.length} checked
          </span>
          <span className="text-crimson">{pct}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-rose-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#8B1E1E] to-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-2.5">
        {CHECKLIST_ITEMS.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                isDone
                  ? "bg-emerald-50/60 border-emerald-200"
                  : "bg-white border-slate-200 hover:border-crimson/35"
              }`}
            >
              <div
                className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isDone
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isDone && <CheckCircle2 className="h-3.5 w-3.5" />}
              </div>
              <div className="min-w-0">
                <p
                  className={`text-sm font-bold ${
                    isDone ? "text-emerald-900 line-through decoration-emerald-500/50" : "text-navy"
                  }`}
                >
                  {item.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────
   MAIN TOOLS HUB
─────────────────────────────────────────────────────────────── */
export default function ToolsClient({
  courses = [],
  colleges = [],
  initialTab = "emi",
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#FAF7F7]">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2B070B] via-[#4A0D16] to-[#0F172A] text-white py-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="container-main relative z-10 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-100 mb-3">
              <IndianRupee className="h-3 w-3 text-rose-200" />
              Free Student Decision Hub
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Online Degree{" "}
              <span className="text-rose-200">Calculators &amp; Planner</span>
            </h1>
            <p className="text-sm sm:text-base text-rose-100/85 mt-3 max-w-2xl leading-relaxed">
              Plan your budget, convert CGPA scores, check UG/PG eligibility
              (including 3-year Diploma pathways), verify university records, and
              tick off your pre-admission checklist — all in one place.
            </p>
          </div>
        </section>

        {/* Tool Switcher Tabs */}
        <section className="container-main -mt-5 relative z-20 pb-12 sm:pb-16 space-y-6">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-2 shadow-lg shadow-navy/5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
              {TOOL_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-crimson text-white shadow-sm"
                        : "bg-transparent text-slate-700 hover:bg-rose-50/70 hover:text-crimson"
                    }`}
                  >
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-rose-50 text-crimson"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold leading-tight truncate">
                        <span className="sm:hidden">{tab.shortLabel}</span>
                        <span className="hidden sm:inline">{tab.label}</span>
                      </p>
                      <p
                        className={`hidden xl:block text-[10px] truncate mt-0.5 ${
                          isActive ? "text-rose-100" : "text-slate-400"
                        }`}
                      >
                        {tab.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tool Panel */}
          <div>
            {activeTab === "emi" && <EmiCalculatorTool courses={courses} />}
            {activeTab === "cgpa" && <CgpaConverterTool />}
            {activeTab === "roi" && <RoiCalculatorTool courses={courses} />}
            {activeTab === "verify" && (
              <EligibilityApprovalTool colleges={colleges} />
            )}
            {activeTab === "checklist" && <AdmissionChecklistTool />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
