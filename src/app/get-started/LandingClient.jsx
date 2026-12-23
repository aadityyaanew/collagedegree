"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { identifyVisitor } from "@/components/shared/VisitorTracker";
import {
  Phone,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Award,
  Wallet,
  Gift,
  ChevronDown,
  ArrowRight,
  Clock,
  GraduationCap,
  Briefcase,
  BookOpen,
  Star,
  User,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TestimonialCard from "@/components/shared/TestimonialCard";
import { testimonials } from "@/data/testimonials";

const WHATSAPP_URL =
  "https://wa.me/918377959878?text=Hi%2C%20I%20want%20free%20counselling%20for%20an%20online%20degree.";

const COURSES = [
  {
    name: "MBA",
    title: "Online MBA",
    tag: "PG · 2 Years",
    fee: "From ₹1.2L",
    roles: "Manager, Consultant, Analyst",
  },
  {
    name: "MCA",
    title: "Online MCA",
    tag: "PG · 2 Years",
    fee: "From ₹1.1L",
    roles: "Software Dev, Cloud, AI/ML",
  },
  {
    name: "BBA",
    title: "Online BBA",
    tag: "UG · 3 Years",
    fee: "From ₹90K",
    roles: "Marketing, Ops, HR Executive",
  },
  {
    name: "BCA",
    title: "Online BCA",
    tag: "UG · 3 Years",
    fee: "From ₹95K",
    roles: "Full-Stack Dev, QA, IT Support",
  },
  {
    name: "B.Com",
    title: "Online B.Com",
    tag: "UG · 3 Years",
    fee: "From ₹65K",
    roles: "Accountant, Tax, Finance",
  },
  {
    name: "M.Com",
    title: "Online M.Com",
    tag: "PG · 2 Years",
    fee: "From ₹60K",
    roles: "Finance Analyst, Auditor",
  },
  {
    name: "BA",
    title: "Online BA",
    tag: "UG · 3 Years",
    fee: "From ₹55K",
    roles: "Civil Services, Media, Content",
  },
  {
    name: "MA",
    title: "Online MA",
    tag: "PG · 2 Years",
    fee: "From ₹50K",
    roles: "Research, Education, Policy",
  },
];

const RECRUITERS = [
  { name: "Amazon", logo: "/partners/amazon.jpg" },
  { name: "Infosys", logo: "/partners/infosys.webp" },
  { name: "TCS", logo: "/partners/tcs.png" },
  { name: "IBM", logo: "/partners/ibm.jpg" },
  { name: "Wipro", logo: "/partners/wipro.webp" },
  { name: "Flipkart", logo: "/partners/flipkart.webp" },
  { name: "Jio", logo: "/partners/jio.webp" },
  { name: "boAt", logo: "/partners/boat.png" },
  { name: "Adani", logo: "/partners/adani.webp" },
];

const LANDING_FAQS = [
  {
    q: "Are these online degrees valid for jobs and government exams?",
    a: "Yes. As per UGC guidelines, online degrees from UGC-DEB entitled universities hold the same recognition as regular on-campus degrees.",
  },
  {
    q: "Is Compare Degree counselling really free?",
    a: "100% free. There are no hidden charges for comparing universities, checking scholarships, or speaking with our advisors.",
  },
  {
    q: "How can I get up to ₹50,000 scholarship support?",
    a: "Submit your details and our advisor will check your eligibility across Merit (10%), Defence (20%), Differently-Abled (20%), Sports (20%), Single Girl Child (10%), Single Mother (10%), and Need-Based options.",
  },
  {
    q: "Can I pay fees in easy monthly EMIs?",
    a: "Yes. Most partner universities offer flexible no-cost EMI plans and semester-wise payment options. Qualifying full-course EMI plans may also be eligible for First EMI Cashback.",
  },
  {
    q: "How quickly will a career advisor call me?",
    a: "Our average callback time is under 15 minutes during counselling hours (9 AM – 8 PM, Mon–Sun). Advisors are available 24×7 for requests.",
  },
];

function WhatsAppIcon({ className = "h-4 w-4 fill-current" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function LandingClient({ universities = [] }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "MBA",
    university: "",
    state: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const scrollToFormWith = (patch = {}) => {
    setForm((prev) => ({ ...prev, ...patch }));
    setSubmitted(false);
    const el = document.getElementById("lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please enter your full name and phone number.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/counselling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          state: form.state.trim() || "Not specified",
          preferredCourse: form.course,
          source: "Landing Page (/get-started)",
          answersSummary: form.university ? { university: form.university } : {},
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Could not submit. Please try again.");
        return;
      }
      identifyVisitor({
        phone: form.phone.trim(),
        email: form.email.trim(),
      });
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const loopedUniversities =
    universities.length > 0 ? [...universities, ...universities] : [];
  const loopedCourses = [...COURSES, ...COURSES];

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy pb-20 lg:pb-0">
      {/* Minimal Conversion Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="container-main h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Compare Degree"
              width={160}
              height={40}
              className="h-9 w-auto"
              style={{ width: "auto" }}
              priority
            />
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="tel:+918377959878"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-semibold transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">+91 8377959878</span>
              <span className="sm:hidden">Call</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO + LEAD FORM */}
        <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-16">
          <div className="container-main">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Value Prop */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-crimson-50 border border-crimson/15 text-crimson text-xs font-bold mb-5">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>UGC-DEB Approved Online Degrees</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-navy mb-4">
                  Compare Top Online Universities &amp; Save up to{" "}
                  <span className="text-crimson">₹50,000</span>
                </h1>

                <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-6">
                  Get free 1-on-1 counselling from 100+ academic experts. Compare
                  fees, NAAC grades, placements, EMI options, and scholarships
                  before you enroll.
                </p>

                <ul className="grid sm:grid-cols-2 gap-2.5 mb-8 text-sm font-medium text-slate-800">
                  {[
                    "100% Free & Unbiased Guidance",
                    "Up to ₹50,000 Scholarship Support",
                    "First EMI Cashback on Eligible Plans",
                    "Callback in Under 15 Minutes",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4.5 w-4.5 text-crimson shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-8 pt-6 border-t border-slate-200">
                  <div>
                    <p className="text-2xl font-extrabold text-navy">50,000+</p>
                    <p className="text-xs text-slate-500">Students Guided</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-navy">100+</p>
                    <p className="text-xs text-slate-500">Advisors 24&times;7</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-navy">₹0</p>
                    <p className="text-xs text-slate-500">Counselling Fee</p>
                  </div>
                </div>
              </div>

              {/* Right High-Converting Lead Form */}
              <div id="lead-form" className="lg:col-span-5 scroll-mt-24">
                <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-slate-300/60 overflow-hidden">
                  {/* Premium Header */}
                  <div className="bg-[#441014] text-white px-6 py-5">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-emerald-300 mb-2.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>100+ Advisors Online &middot; &lt;15 min Callback</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                      Get Free 1-on-1 Counselling
                    </h2>
                    <p className="text-xs text-rose-100/85 mt-1">
                      Compare universities, EMI options &amp; up to ₹50,000
                      scholarships.
                    </p>
                  </div>

                  <div className="p-6 sm:p-7">
                    {submitted ? (
                      <div className="py-8 text-center space-y-3">
                        <div className="h-14 w-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                          <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-bold text-navy">
                          Thank You!
                        </h3>
                        <p className="text-sm text-slate-600">
                          Our senior academic advisor will call you shortly with{" "}
                          <strong>{form.course}</strong>
                          {form.university ? ` (${form.university})` : ""}{" "}
                          fees &amp; scholarship eligibility.
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setSubmitted(false)}
                          className="rounded-xl mt-2"
                        >
                          Submit Another Request
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-3.5">
                        {error && (
                          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 font-medium">
                            {error}
                          </p>
                        )}
                        {form.university && (
                          <div className="text-xs bg-crimson-50 border border-crimson/20 text-crimson rounded-xl px-3.5 py-2 flex items-center justify-between gap-2">
                            <span className="truncate font-semibold">
                              University: {form.university}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, university: "" }))
                              }
                              className="font-bold underline shrink-0 cursor-pointer"
                            >
                              Clear
                            </button>
                          </div>
                        )}

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input
                              required
                              type="text"
                              value={form.name}
                              onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                              }
                              placeholder="Enter your full name"
                              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Mobile Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input
                              required
                              type="tel"
                              value={form.phone}
                              onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                              }
                              placeholder="10-digit mobile number"
                              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                            <input
                              type="email"
                              value={form.email}
                              onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                              }
                              placeholder="you@example.com (optional)"
                              className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                              Course *
                            </label>
                            <div className="relative">
                              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                              <select
                                value={form.course}
                                onChange={(e) =>
                                  setForm({ ...form, course: e.target.value })
                                }
                                className="w-full h-11 pl-9 pr-2.5 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                              >
                                {COURSES.map((c) => (
                                  <option key={c.name} value={c.name}>
                                    {c.name}
                                  </option>
                                ))}
                                <option value="Executive MBA">Executive MBA</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                              City / State
                            </label>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                              <input
                                type="text"
                                value={form.state}
                                onChange={(e) =>
                                  setForm({ ...form, state: e.target.value })
                                }
                                placeholder="e.g. Delhi"
                                className="w-full h-11 pl-9 pr-3 rounded-xl bg-slate-50 focus:bg-white border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 transition-all"
                              />
                            </div>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          disabled={submitting}
                          className="w-full h-12 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-bold text-sm sm:text-base shadow-md shadow-crimson/20 hover:shadow-lg transition-all cursor-pointer mt-1"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Get Free Counselling Now
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>

                        <div className="pt-2 flex flex-col items-center gap-2 text-center">
                          <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-600" />
                            <span>Prefer chat? Message us on WhatsApp</span>
                          </a>
                          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            <span>100% Free &middot; Zero Spam &middot; Secure</span>
                          </p>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDING COLLEGES MARQUEE */}
        {loopedUniversities.length > 0 && (
          <section className="py-12 sm:py-16 bg-white border-b border-slate-200 overflow-hidden">
            <div className="container-main mb-8 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson mb-2">
                UGC-DEB Recognized Universities
              </p>
              <h2 className="heading-2 mb-1">Top Online Universities</h2>
              <p className="text-sm text-slate-500">
                Tap any university to get course details &amp; scholarship
                eligibility.
              </p>
            </div>

            <div className="relative overflow-hidden w-full">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 px-2">
                {loopedUniversities.map((u, idx) => (
                  <button
                    key={`${u.id}-${idx}`}
                    type="button"
                    onClick={() => scrollToFormWith({ university: u.shortName })}
                    className="group w-[220px] sm:w-[250px] shrink-0 bg-white border border-slate-200 hover:border-crimson/40 rounded-2xl p-4 text-left shadow-2xs hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="h-14 flex items-center justify-center mb-3 bg-slate-50 rounded-xl px-3">
                      {u.logo ? (
                        <img
                          src={u.logo}
                          alt={u.shortName}
                          loading="lazy"
                          className="max-h-10 w-auto max-w-[85%] object-contain"
                        />
                      ) : (
                        <span className="text-xs font-bold text-navy text-center line-clamp-2">
                          {u.shortName}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-navy truncate">
                      {u.shortName}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1.5 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <Star className="h-3 w-3 fill-emerald-600 text-emerald-600" />
                        NAAC {u.naacGrade || "A"}
                      </span>
                      <span className="text-crimson font-semibold group-hover:underline">
                        Get Fees &rarr;
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SLIDING COURSES MARQUEE (Opposite Direction) */}
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200 overflow-hidden">
          <div className="container-main mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson mb-2">
              Trending Online Programs
            </p>
            <h2 className="heading-2 mb-1">Choose Your Degree</h2>
            <p className="text-sm text-slate-500">
              Hover to pause or tap any program to request its fee comparison.
            </p>
          </div>

          <div className="relative overflow-hidden w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />

            <div
              className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-5 px-2"
              style={{ animationDirection: "reverse" }}
            >
              {loopedCourses.map((course, idx) => (
                <button
                  key={`${course.name}-${idx}`}
                  type="button"
                  onClick={() => scrollToFormWith({ course: course.name })}
                  className="group w-[260px] sm:w-[290px] shrink-0 bg-white border border-slate-200 hover:border-crimson rounded-2xl p-5 text-left shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="h-9 w-9 rounded-xl bg-crimson-50 text-crimson flex items-center justify-center shrink-0">
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        {course.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-navy group-hover:text-crimson transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-xs font-bold text-emerald-700 mt-1">
                      {course.fee}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 flex items-start gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span>{course.roles}</span>
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-crimson">
                    <span>Get Free Counselling</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* COLORFUL SLIDING HIRING PARTNERS / PLACEMENT STRIP */}
        <section className="py-14 bg-white border-b border-slate-200 overflow-hidden">
          <div className="container-main mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson mb-2">
              Career Outcomes &amp; Placements
            </p>
            <h2 className="heading-2 mb-1">Top Recruiters &amp; Hiring Partners</h2>
            <p className="text-sm text-slate-500">
              Build career-ready skills recognized across leading industries.
            </p>
          </div>

          <div className="relative overflow-hidden w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 px-2">
              {[...RECRUITERS, ...RECRUITERS].map((r, idx) => (
                <div
                  key={`${r.name}-${idx}`}
                  className="h-20 w-40 shrink-0 rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:shadow-md hover:border-crimson/40 flex items-center justify-center p-4 transition-all"
                >
                  <Image
                    src={r.logo}
                    alt={r.name}
                    width={120}
                    height={52}
                    className="max-h-11 w-auto max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCHOLARSHIP & OFFERS */}
        <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
          <div className="container-main">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="heading-2 mb-2">
                Exclusive Financial Support &amp; Benefits
              </h2>
              <p className="text-body">
                Making accredited higher education more affordable for students
                and working professionals.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Award,
                  title: "Up to ₹50,000 Scholarship",
                  desc: "Merit (10%), Defence (20%), Differently-Abled (20%), Sports (20%), Single Girl Child (10%), Single Mother (10%) & Need-Based support.",
                },
                {
                  icon: Wallet,
                  title: "First EMI Cashback Offer",
                  desc: "Eligible students enrolling in qualifying full-course EMI plans may receive cashback equal to their first EMI.",
                },
                {
                  icon: Gift,
                  title: "Refer & Earn ₹7,000",
                  desc: "Separate referral reward of flat ₹7,000 for every successful and verified UG or PG admission referred.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6"
                >
                  <div className="h-11 w-11 rounded-xl bg-crimson-50 text-crimson flex items-center justify-center mb-4">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 text-center mt-6">
              *All scholarships, cashback, and referral rewards are subject to
              eligibility verification and applicable terms.
            </p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
          <div className="container-main">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="heading-2 mb-2">Trusted by 50,000+ Students</h2>
              <p className="text-body">
                See how Compare Degree helped students pick the right university
                with confidence.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="container-main max-w-3xl">
            <h2 className="heading-2 text-center mb-8">Quick Questions</h2>
            <div className="space-y-3">
              {LANDING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border bg-white ${
                      isOpen ? "border-crimson/30" : "border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-navy">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-crimson" : "text-slate-400"
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA BAND */}
        <section className="py-14 sm:py-16 bg-[#441014] text-white text-center">
          <div className="container-main max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Ready to Start Your Degree?
            </h2>
            <p className="text-sm sm:text-base text-rose-100/85 mb-7">
              Speak with our academic experts today for free university
              shortlisting, fee comparison, and scholarship guidance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToFormWith({})}
                className="w-full sm:w-auto px-7 h-12 rounded-xl bg-white hover:bg-rose-50 text-[#441014] font-bold text-sm transition-colors cursor-pointer"
              >
                Request Free Callback
              </button>
              <a
                href="tel:+918377959878"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                +91 8377959878
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold text-sm transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 fill-white" />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-6 text-center">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>&copy; {new Date().getFullYear()} Compare Degree. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-slate-200 px-3 py-2 grid grid-cols-3 gap-2 shadow-lg">
        <a
          href="tel:+918377959878"
          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-navy text-white text-xs font-bold"
        >
          <Phone className="h-3.5 w-3.5" />
          Call
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-[#25D366] text-white text-xs font-bold"
        >
          <WhatsAppIcon className="h-3.5 w-3.5 fill-white" />
          Chat
        </a>
        <button
          type="button"
          onClick={() => scrollToFormWith({})}
          className="inline-flex items-center justify-center h-10 rounded-xl bg-crimson text-white text-xs font-bold"
        >
          Apply Free
        </button>
      </div>
    </div>
  );
}
