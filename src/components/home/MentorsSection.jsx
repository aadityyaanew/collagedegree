"use client";

import { useState } from "react";
import {
  PhoneCall,
  Briefcase,
  Award,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";

const FALLBACK_MENTORS = [
  {
    _id: "m1",
    name: "Aaditya Verma",
    image: "/aboutimg.jpeg",
    experience: "8+ Years Experience",
    role: "Senior Career Advisor",
    expertise: "Online MBA, Executive Programs & Career Growth",
  },
  {
    _id: "m2",
    name: "Priya Sharma",
    image: "",
    experience: "6+ Years Experience",
    role: "Academic Counsellor",
    expertise: "BBA, BCA, B.Com & Undergraduate Admissions",
  },
  {
    _id: "m3",
    name: "Rohan Mehta",
    image: "",
    experience: "7+ Years Experience",
    role: "Tech & PG Advisor",
    expertise: "MCA, Data Science, AI/ML & Global Online Degrees",
  },
];

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

const COURSES = [
  "MBA",
  "Executive MBA",
  "MCA",
  "BBA",
  "BCA",
  "B.Com",
  "M.Com",
  "BA",
  "MA",
  "M.Sc Data Science",
  "Other",
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  course: "MBA",
  city: "",
  state: "",
};

export default function MentorsSection({ initialMentors = [] }) {
  const mentorsList =
    initialMentors && initialMentors.length > 0
      ? initialMentors
      : FALLBACK_MENTORS;
  const [selectedMentor, setSelectedMentor] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSelectMentor = (mentor) => {
    setSelectedMentor(mentor.name);
    setSubmitted(false);
    setError("");
    const el = document.getElementById("mentor-booking-form");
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
      setError("Please enter a valid 10-digit phone number.");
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
          city: form.city.trim(),
          state: form.state.trim() || "Not specified",
          preferredCourse: form.course,
          source: selectedMentor
            ? `Mentor Call Booking (${selectedMentor})`
            : "Mentor Section Form (24x7 Advisors)",
          answersSummary: { mentor: selectedMentor || "Any Available Advisor" },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to book your call. Please try again.");
        return;
      }

      setSubmitted(true);
      setForm(EMPTY_FORM);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SectionWrapper id="mentors" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="container-main">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2.5">
            Expert Guidance
          </p>
          <h2 className="heading-2 mb-3">Meet Our Academic Experts</h2>
          <p className="text-body">
            Experienced mentors who help you shortlist the right university,
            course, and scholarship options.
          </p>
        </div>

        {/* Mentor Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mentorsList.map((mentor) => (
            <div
              key={mentor._id || mentor.id || mentor.name}
              className={`group bg-white border rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col ${
                selectedMentor === mentor.name
                  ? "border-crimson ring-2 ring-crimson/15"
                  : "border-slate-200 hover:border-crimson/35"
              }`}
            >
              {/* Photo */}
              <div className="relative h-60 w-full bg-slate-100 overflow-hidden">
                {mentor.image ? (
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-103"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#441014] to-crimson flex flex-col items-center justify-center text-white">
                    <span className="h-20 w-20 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-extrabold tracking-wide">
                      {getInitials(mentor.name)}
                    </span>
                  </div>
                )}
                {mentor.experience && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 text-navy text-[11px] font-bold shadow-xs inline-flex items-center gap-1">
                    <Briefcase className="h-3 w-3 text-crimson" />
                    {mentor.experience}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-navy">
                    {mentor.name}
                  </h3>
                  <p className="text-xs font-semibold text-crimson mb-3">
                    {mentor.role}
                  </p>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 mb-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-crimson" />
                      Career Advisor Expert In
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-navy leading-snug">
                      {mentor.expertise}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={() => handleSelectMentor(mentor)}
                  className="w-full h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer"
                >
                  <PhoneCall className="h-4 w-4 mr-2" />
                  Book a Call
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Inline Booking Form + 100+ Available 24x7 */}
        <div
          id="mentor-booking-form"
          className="scroll-mt-24 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-crimson/20 text-crimson text-xs font-bold mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>100+ Advisors Available to You 24&times;7</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mb-3">
                Book a Free Call with a Career Advisor
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {selectedMentor ? (
                  <>
                    Selected Advisor:{" "}
                    <strong className="text-crimson">{selectedMentor}</strong>.
                    Fill in your details and we&apos;ll arrange your callback.
                  </>
                ) : (
                  "Share your details below and one of our 100+ experienced career advisors will call you back anytime—24×7 support."
                )}
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>100% Free &middot; Unbiased Advice &middot; No Spam</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="bg-white rounded-2xl border border-emerald-200 p-8 text-center space-y-2.5">
                  <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h4 className="text-lg font-bold text-navy">
                    Call Request Confirmed!
                  </h4>
                  <p className="text-sm text-slate-600">
                    {selectedMentor
                      ? `${selectedMentor} will reach out to you shortly.`
                      : "One of our 100+ advisors will call you shortly."}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 rounded-xl"
                  >
                    Book Another Call
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-3.5 shadow-2xs"
                >
                  {error && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {error}
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name *"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    />
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="Phone Number *"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="Email Address *"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    />
                    <select
                      required
                      value={form.course}
                      onChange={(e) =>
                        setForm({ ...form, course: e.target.value })
                      }
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    >
                      {COURSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="City *"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    />
                    <input
                      required
                      type="text"
                      value={form.state}
                      onChange={(e) =>
                        setForm({ ...form, state: e.target.value })
                      }
                      placeholder="State *"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Booking Call...
                      </>
                    ) : (
                      <>
                        <PhoneCall className="mr-2 h-4 w-4" />
                        Book a Free Call
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
