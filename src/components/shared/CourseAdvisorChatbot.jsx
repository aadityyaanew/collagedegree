"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { identifyVisitor } from "@/components/shared/VisitorTracker";
import {
  Bot,
  X,
  Send,
  Loader2,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

const UG_COURSES = ["BBA", "BCA", "B.Com", "BA"];
const PG_COURSES = ["MBA", "MCA", "M.Com", "MA"];
const BUDGETS = ["Under ₹1 Lakh", "₹1 – 2 Lakhs", "Need EMI / Scholarship"];

export default function CourseAdvisorChatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("level"); // level | course | budget | name | phone | done
  const [answers, setAnswers] = useState({
    level: "",
    course: "",
    budget: "",
    name: "",
    phone: "",
  });
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! I'm your Compare Degree Course Advisor. Let's find the best online degree for you in 30 seconds. Which level are you looking for?",
    },
  ]);
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const addMessage = (from, text) => {
    setMessages((prev) => [...prev, { from, text }]);
  };

  const resetChat = () => {
    setStep("level");
    setAnswers({ level: "", course: "", budget: "", name: "", phone: "" });
    setInput("");
    setMessages([
      {
        from: "bot",
        text: "Hi! I'm your Compare Degree Course Advisor. Which level are you looking for?",
      },
    ]);
  };

  const pickLevel = (level) => {
    setAnswers((prev) => ({ ...prev, level }));
    addMessage("user", level);
    setStep("course");
    addMessage(
      "bot",
      `Great choice! Which ${level} online course interests you most?`
    );
  };

  const pickCourse = (course) => {
    setAnswers((prev) => ({ ...prev, course }));
    addMessage("user", course);
    setStep("budget");
    addMessage("bot", `Nice! What budget works best for your ${course}?`);
  };

  const pickBudget = (budget) => {
    setAnswers((prev) => ({ ...prev, budget }));
    addMessage("user", budget);
    setStep("name");
    addMessage(
      "bot",
      `Awesome — I can shortlist top UGC-approved universities for ${answers.course} (${budget}). What's your full name?`
    );
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    setInput("");

    if (step === "name") {
      setAnswers((prev) => ({ ...prev, name: val }));
      addMessage("user", val);
      setStep("phone");
      addMessage(
        "bot",
        `Thanks, ${val}! Please share your 10-digit mobile number so our senior advisor can call you with personalized options.`
      );
      return;
    }

    if (step === "phone") {
      if (val.replace(/\D/g, "").length < 10) {
        addMessage("bot", "Please enter a valid 10-digit mobile number.");
        return;
      }
      addMessage("user", val);
      setSubmitting(true);
      try {
        const res = await fetch("/api/counselling", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: answers.name,
            phone: val,
            preferredCourse: answers.course,
            budget: answers.budget,
            source: "Course Advisor Chatbot",
            answersSummary: {
              level: answers.level,
              course: answers.course,
              budget: answers.budget,
            },
          }),
        });
        if (res.ok) {
          identifyVisitor({ phone: val });
        }
        setAnswers((prev) => ({ ...prev, phone: val }));
        setStep("done");
        addMessage(
          "bot",
          `All set, ${answers.name}! Our advisor will contact you shortly regarding ${answers.course} options, fees, and up to ₹50,000 scholarship eligibility.`
        );
      } catch {
        addMessage(
          "bot",
          "Oops, something went wrong saving your request. Please try calling +91 8377959878."
        );
      } finally {
        setSubmitting(false);
      }
    }
  };

  if (
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/career-studio")
  ) {
    return null;
  }

  const courseOptions = answers.level === "UG" ? UG_COURSES : PG_COURSES;

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-[60]">
      {/* Chat Window */}
      {open && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-[360px] h-[480px] max-h-[70vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-[#441014] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Course Advisor</p>
                <p className="text-[11px] text-emerald-300 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Online &middot; Free Guidance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                className="p-1.5 rounded-lg hover:bg-white/15 text-rose-100 cursor-pointer"
                title="Restart chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/15 text-white cursor-pointer"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    m.from === "user"
                      ? "bg-crimson text-white rounded-br-sm"
                      : "bg-white border border-slate-200 text-navy rounded-bl-sm shadow-2xs"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick Reply Options */}
            {step === "level" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {["UG", "PG"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => pickLevel(lvl)}
                    className="px-4 py-2 rounded-full bg-white border border-crimson/30 text-crimson hover:bg-crimson hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {lvl === "UG" ? "UG (After 12th)" : "PG (After Graduation)"}
                  </button>
                ))}
              </div>
            )}

            {step === "course" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {courseOptions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => pickCourse(c)}
                    className="px-4 py-2 rounded-full bg-white border border-crimson/30 text-crimson hover:bg-crimson hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Online {c}
                  </button>
                ))}
              </div>
            )}

            {step === "budget" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => pickBudget(b)}
                    className="px-3.5 py-2 rounded-full bg-white border border-crimson/30 text-crimson hover:bg-crimson hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    {b}
                  </button>
                ))}
              </div>
            )}

            {step === "done" && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Request submitted! Expect a call shortly.</span>
              </div>
            )}

            {submitting && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-crimson" />
                <span>Submitting your details...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Bar (for Name / Phone) */}
          {(step === "name" || step === "phone") && (
            <form
              onSubmit={handleTextSubmit}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                autoFocus
                type={step === "phone" ? "tel" : "text"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  step === "name"
                    ? "Type your full name..."
                    : "Enter 10-digit mobile number..."
                }
                className="flex-1 h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm outline-none focus:border-crimson"
              />
              <button
                type="submit"
                disabled={submitting}
                className="h-10 w-10 rounded-xl bg-crimson hover:bg-crimson-dark text-white flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      )}

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close Advisor" : "Course Advisor"}
          className="inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:h-13 sm:w-auto sm:px-5 rounded-full bg-crimson hover:bg-crimson-dark text-white font-bold text-sm shadow-xl shadow-crimson/25 transition-all active:scale-95 cursor-pointer"
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <Bot className="h-5 w-5" />
          )}
          <span className="hidden sm:inline">
            {open ? "Close Advisor" : "Course Advisor"}
          </span>
        </button>
      </div>
    </div>
  );
}
