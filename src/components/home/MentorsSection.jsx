"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall,
  Briefcase,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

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

const ANY_ADVISOR_KEY = "__any__";

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  course: "MBA",
  city: "",
  state: "",
};

function getDefaultCourseForMentor(mentor) {
  const text = `${mentor?.expertise || ""} ${mentor?.role || ""}`.toLowerCase();
  if (text.includes("executive mba")) return "Executive MBA";
  if (text.includes("data science") || text.includes("ai/ml") || text.includes("analytics")) {
    return "M.Sc Data Science";
  }
  if (text.includes("mca")) return "MCA";
  if (text.includes("bba")) return "BBA";
  if (text.includes("bca")) return "BCA";
  if (text.includes("b.com") || text.includes("bcom")) return "B.Com";
  if (text.includes("m.com") || text.includes("mcom")) return "M.Com";
  if (text.includes("mba")) return "MBA";
  if (text.includes("ma")) return "MA";
  if (text.includes("ba")) return "BA";
  return "MBA";
}

export default function MentorsSection({ initialMentors = [] }) {
  const mentorsList =
    initialMentors && initialMentors.length > 0
      ? initialMentors
      : FALLBACK_MENTORS;
  const [selectedMentor, setSelectedMentor] = useState("");
  const [mentorModalOpen, setMentorModalOpen] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [formsByMentor, setFormsByMentor] = useState({});
  const [submittedByMentor, setSubmittedByMentor] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const activeMentorKey = selectedMentor || ANY_ADVISOR_KEY;
  const activeMentorObj = mentorsList.find((m) => m.name === selectedMentor) || null;
  const form = formsByMentor[activeMentorKey] || {
    ...EMPTY_FORM,
    course: activeMentorObj ? getDefaultCourseForMentor(activeMentorObj) : "MBA",
  };
  const submitted = Boolean(submittedByMentor[activeMentorKey]);

  const updateFormField = (field, value) => {
    setFormsByMentor((prev) => ({
      ...prev,
      [activeMentorKey]: {
        ...(prev[activeMentorKey] || {
          ...EMPTY_FORM,
          course: activeMentorObj ? getDefaultCourseForMentor(activeMentorObj) : "MBA",
        }),
        [field]: value,
      },
    }));
  };

  const setMentorSelection = (mentorName) => {
    setSelectedMentor(mentorName);
    setError("");
    const mentor = mentorsList.find((m) => m.name === mentorName);
    const key = mentorName || ANY_ADVISOR_KEY;
    setFormsByMentor((prev) => {
      if (prev[key]) return prev;
      return {
        ...prev,
        [key]: {
          ...EMPTY_FORM,
          course: mentor ? getDefaultCourseForMentor(mentor) : "MBA",
        },
      };
    });
  };

  const safeIndex =
    mentorsList.length > 0 ? mobileIndex % mentorsList.length : 0;
  const activeMentor = mentorsList[safeIndex];

  const handlePrev = () => {
    setMobileIndex((prev) =>
      mentorsList.length > 0
        ? (prev - 1 + mentorsList.length) % mentorsList.length
        : 0
    );
  };

  const handleNext = () => {
    setMobileIndex((prev) =>
      mentorsList.length > 0 ? (prev + 1) % mentorsList.length : 0
    );
  };

  const renderMentorCard = (mentor) => (
    <div
      key={mentor._id || mentor.id || mentor.name}
      className={`group bg-white border rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col h-full ${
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
          <h3 className="text-lg font-extrabold text-navy">{mentor.name}</h3>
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
  );

  const handleSelectMentor = (mentor) => {
    setMentorSelection(mentor.name);
    setError("");
    setMentorModalOpen(true);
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

    const submittingKey = activeMentorKey;
    const submittingMentor = activeMentorObj;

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
          source: submittingMentor
            ? `Mentor Call Booking (${submittingMentor.name})`
            : "Mentor Section Form (24x7 Advisors)",
          answersSummary: {
            mentor: submittingMentor ? submittingMentor.name : "Any Available Advisor",
            mentorId: submittingMentor?._id || submittingMentor?.id || "",
            mentorRole: submittingMentor?.role || "",
            mentorExpertise: submittingMentor?.expertise || "",
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to book your call. Please try again.");
        return;
      }

      setSubmittedByMentor((prev) => ({ ...prev, [submittingKey]: true }));
      setFormsByMentor((prev) => ({
        ...prev,
        [submittingKey]: {
          ...EMPTY_FORM,
          course: submittingMentor
            ? getDefaultCourseForMentor(submittingMentor)
            : "MBA",
        },
      }));
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderBookingForm = (isModal = false) =>
    submitted ? (
      <div
        className={`bg-white rounded-2xl p-6 sm:p-8 text-center space-y-2.5 ${
          isModal ? "border border-emerald-200/80" : "border border-emerald-200"
        }`}
      >
        <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
        </div>
        <h4 className="text-lg font-bold text-navy">Call Request Confirmed!</h4>
        <p className="text-sm text-slate-600">
          {selectedMentor
            ? `${selectedMentor} will reach out to you shortly.`
            : "One of our 100+ advisors will call you shortly."}
        </p>
        <div className="flex items-center justify-center gap-2 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setSubmittedByMentor((prev) => ({
                ...prev,
                [activeMentorKey]: false,
              }))
            }
            className="rounded-xl"
          >
            Book Another Call
          </Button>
          {isModal && (
            <Button
              type="button"
              onClick={() => setMentorModalOpen(false)}
              className="rounded-xl bg-crimson hover:bg-crimson-dark text-white"
            >
              Done
            </Button>
          )}
        </div>
      </div>
    ) : (
      <form
        onSubmit={handleSubmit}
        className={`bg-white rounded-2xl space-y-3.5 ${
          isModal ? "p-1" : "border border-slate-200 p-5 sm:p-6 shadow-2xs"
        }`}
      >
        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {/* Select Academic Expert */}
        {!isModal && (
          <div className="space-y-1.5">
            <label
              htmlFor="selected-academic-expert"
              className="block text-xs font-bold text-slate-600"
            >
              Academic Expert
            </label>
            <select
              id="selected-academic-expert"
              value={selectedMentor}
              onChange={(e) => setMentorSelection(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15 font-medium text-navy"
            >
              <option value="">Any Available Advisor (24×7)</option>
              {mentorsList.map((m) => (
                <option key={m._id || m.id || m.name} value={m.name}>
                  {m.name} — {m.role}
                </option>
              ))}
            </select>
            {activeMentorObj && (
              <p className="text-[11px] text-slate-500">
                Expert in:{" "}
                <span className="font-semibold text-navy">
                  {activeMentorObj.expertise}
                </span>
              </p>
            )}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3.5">
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => updateFormField("name", e.target.value)}
            placeholder="Full Name *"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
          />
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => updateFormField("phone", e.target.value)}
            placeholder="Phone Number *"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3.5">
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => updateFormField("email", e.target.value)}
            placeholder="Email Address *"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
          />
          <select
            required
            value={form.course}
            onChange={(e) => updateFormField("course", e.target.value)}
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
            onChange={(e) => updateFormField("city", e.target.value)}
            placeholder="City *"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15"
          />
          <input
            required
            type="text"
            value={form.state}
            onChange={(e) => updateFormField("state", e.target.value)}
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
              {activeMentorObj
                ? `Book a Call with ${activeMentorObj.name}`
                : "Book a Free Call"}
            </>
          )}
        </Button>
      </form>
    );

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

        {/* Mobile: Single Mentor Card View */}
        {activeMentor && (
          <div className="md:hidden mb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMentor._id || activeMentor.id || activeMentor.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {renderMentorCard(activeMentor)}
              </motion.div>
            </AnimatePresence>

            {mentorsList.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous mentor"
                  className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {mentorsList.map((m, idx) => (
                    <button
                      key={m._id || m.id || m.name || idx}
                      type="button"
                      onClick={() => setMobileIndex(idx)}
                      aria-label={`Show mentor ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? "w-6 bg-crimson"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next mentor"
                  className="h-9 w-9 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Desktop: Mentor Cards Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mentorsList.map((mentor) => renderMentorCard(mentor))}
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

            <div className="lg:col-span-7">{renderBookingForm(false)}</div>
          </div>
        </div>
      </div>

      {/* Per-Expert Booking Modal (opens without scrolling down) */}
      <Dialog open={mentorModalOpen} onOpenChange={setMentorModalOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-5 sm:p-6 bg-white">
          <DialogHeader className="text-left pr-6">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 rounded-full overflow-hidden bg-slate-100 shrink-0 ring-2 ring-crimson/15">
                {activeMentorObj?.image ? (
                  <img
                    src={activeMentorObj.image}
                    alt={activeMentorObj.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#441014] to-crimson flex items-center justify-center text-white text-sm font-extrabold">
                    {getInitials(activeMentorObj?.name || selectedMentor)}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <DialogTitle className="text-lg font-extrabold text-navy leading-snug">
                  {activeMentorObj
                    ? `Book a Call with ${activeMentorObj.name}`
                    : "Book a Free Call"}
                </DialogTitle>
                {activeMentorObj && (
                  <DialogDescription className="text-xs text-slate-600 mt-0.5">
                    <span className="font-semibold text-crimson">
                      {activeMentorObj.role}
                    </span>
                    {activeMentorObj.experience
                      ? ` · ${activeMentorObj.experience}`
                      : ""}
                  </DialogDescription>
                )}
              </div>
            </div>
            {activeMentorObj?.expertise && (
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                <span className="font-bold text-navy">Expert in: </span>
                {activeMentorObj.expertise}
              </div>
            )}
          </DialogHeader>

          <div className="mt-1">{renderBookingForm(true)}</div>
        </DialogContent>
      </Dialog>
    </SectionWrapper>
  );
}
