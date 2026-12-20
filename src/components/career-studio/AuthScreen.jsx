"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, ArrowRight, Check, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_ROLES } from "@/lib/careerRoles";

export default function AuthScreen({ onAuthenticated }) {
  const [tab, setTab] = useState("login"); // login | signup
  const [loginMethod, setLoginMethod] = useState("password"); // password | otp
  const [otpStep, setOtpStep] = useState("form"); // form | code
  const [otpCode, setOtpCode] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    currentQualification: "Graduate",
    targetRole: "Data Analyst",
    consentGiven: true,
  });

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => setResendTimer((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  const resetMessages = () => {
    setError("");
    setNotice("");
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setOtpStep("form");
    setOtpCode("");
    resetMessages();
  };

  const handleSendOtp = async (purpose, e) => {
    if (e) e.preventDefault();
    resetMessages();

    if (purpose === "signup") {
      if (!form.name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (form.phone.replace(/\D/g, "").length < 10) {
        setError("Please enter a valid 10-digit phone number.");
        return;
      }
      if (form.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch("/api/career-studio/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, phone: form.phone, purpose }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send verification code.");
        return;
      }
      setOtpStep("code");
      setResendTimer(30);
      setNotice(`We sent a 6-digit code to ${form.email}.`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (purpose, e) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      const res = await fetch("/api/career-studio/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          code: otpCode,
          purpose,
          name: form.name,
          phone: form.phone,
          password: form.password,
          currentQualification: form.currentQualification,
          targetRole: form.targetRole,
          consentGiven: form.consentGiven,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid verification code.");
        return;
      }
      onAuthenticated();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      const res = await fetch("/api/career-studio/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        return;
      }
      onAuthenticated();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activePurpose = tab === "signup" ? "signup" : "login";

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col">
      {/* Minimal Top Header */}
      <header className="h-16 px-5 sm:px-8 flex items-center justify-between border-b border-slate-200/80 bg-white">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Compare Degree"
            width={140}
            height={36}
            style={{ width: "auto" }}
            className="h-8 w-auto object-contain"
            priority
          />
          <span className="h-5 w-px bg-slate-200 hidden sm:inline-block" />
          <span className="text-xs font-semibold text-slate-600 hidden sm:inline-block">
            Career Studio
          </span>
        </Link>
        <Link
          href="/"
          className="text-xs font-medium text-slate-600 hover:text-navy transition-colors"
        >
          Back to website
        </Link>
      </header>

      {/* Main Split Card */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-4xl grid lg:grid-cols-12 bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.08)]">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 bg-slate-50/90 border-b lg:border-b-0 lg:border-r border-slate-200/80 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-crimson mb-3">
                Student Career Workspace
              </p>
              <h1 className="text-2xl font-bold text-navy tracking-tight leading-snug mb-3">
                Plan your career and next degree in one place.
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed mb-7">
                Build tailored resumes, review estimated ATS alignment, evaluate
                your role readiness, and compare verified UG and PG programs from
                Compare Degree.
              </p>

              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  "Role-specific resume builder with PDF export",
                  "Resume vs. job description ATS review",
                  "Timed skill checks with gap reports",
                  "Verified UG & PG degree recommendations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-crimson shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200/80 flex items-center gap-2 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>Email verification keeps your account secure.</span>
            </div>
          </div>

          {/* Right Auth Column */}
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
            {/* Primary Tabs: Sign in / Create account */}
            <div className="inline-flex border border-slate-200 rounded-lg p-0.5 mb-6 w-fit bg-slate-50">
              {[
                { id: "login", label: "Sign in" },
                { id: "signup", label: "Create account" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTab(t.id)}
                  className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    tab === t.id
                      ? "bg-white text-navy shadow-2xs border border-slate-200/80"
                      : "text-slate-500 hover:text-navy"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <h2 className="text-xl font-bold text-navy tracking-tight mb-1">
              {otpStep === "code"
                ? "Verify your email"
                : tab === "signup"
                ? "Create your student account"
                : "Sign in to Career Studio"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mb-5">
              {otpStep === "code"
                ? "Enter the 6-digit code sent to your inbox."
                : tab === "signup"
                ? "First-time sign-ups verify their email with a 6-digit OTP."
                : "Sign in using your password or a one-time email code."}
            </p>

            {/* Login Method Toggle (only on Sign in tab) */}
            {tab === "login" && otpStep === "form" && (
              <div className="flex gap-2 mb-5">
                {[
                  { id: "password", label: "Use password" },
                  { id: "otp", label: "Use email OTP" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setLoginMethod(m.id);
                      resetMessages();
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      loginMethod === m.id
                        ? "border-navy bg-navy text-white"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            {error && (
              <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {error}
              </div>
            )}
            {notice && !error && (
              <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                {notice}
              </div>
            )}

            {/* Shared OTP Verification Step (for both Sign up & Login via OTP) */}
            {otpStep === "code" ? (
              <form
                onSubmit={(e) => handleVerifyOtp(activePurpose, e)}
                className="space-y-3.5"
              >
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    6-digit verification code
                  </label>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) =>
                      setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-center text-lg font-bold tracking-[0.4em] outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading || otpCode.length !== 6}
                  className="w-full h-10 rounded-lg bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                  {tab === "signup" ? "Verify & create account" : "Verify & sign in"}
                  {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStep("form");
                      setOtpCode("");
                      resetMessages();
                    }}
                    className="text-slate-500 hover:text-navy font-medium cursor-pointer"
                  >
                    Go back
                  </button>
                  <button
                    type="button"
                    disabled={resendTimer > 0 || loading}
                    onClick={() => handleSendOtp(activePurpose)}
                    className="text-crimson font-semibold disabled:text-slate-400 cursor-pointer"
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
                  </button>
                </div>
              </form>
            ) : tab === "login" && loginMethod === "password" ? (
              /* Login with Password */
              <form onSubmit={handlePasswordLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Email address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Password
                  </label>
                  <input
                    required
                    type="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 rounded-lg bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer mt-2"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                  Sign in
                  {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            ) : tab === "login" && loginMethod === "otp" ? (
              /* Login with Email OTP */
              <form
                onSubmit={(e) => handleSendOtp("login", e)}
                className="space-y-3.5"
              >
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Registered email address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 rounded-lg bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer mt-2"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Mail className="h-4 w-4 mr-2" />
                  )}
                  Send login code
                </Button>
              </form>
            ) : (
              /* First-time Sign up (OTP required) */
              <form
                onSubmit={(e) => handleSendOtp("signup", e)}
                className="space-y-3.5"
              >
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Full name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Riya Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Phone number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="10-digit mobile"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Email address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Create password *
                  </label>
                  <input
                    required
                    type="password"
                    minLength={6}
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Qualification
                    </label>
                    <select
                      value={form.currentQualification}
                      onChange={(e) =>
                        setForm({ ...form, currentQualification: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-navy"
                    >
                      <option>12th Pass</option>
                      <option>Undergraduate</option>
                      <option>Graduate</option>
                      <option>Working Professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Target role
                    </label>
                    <select
                      value={form.targetRole}
                      onChange={(e) =>
                        setForm({ ...form, targetRole: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-navy"
                    >
                      {ALL_ROLES.map((r) => (
                        <option key={r.name} value={r.name}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="flex items-start gap-2 text-xs text-slate-500 pt-1">
                  <input
                    required
                    type="checkbox"
                    checked={form.consentGiven}
                    onChange={(e) =>
                      setForm({ ...form, consentGiven: e.target.checked })
                    }
                    className="mt-0.5 accent-crimson"
                  />
                  <span>
                    I agree to store my profile, resumes, and assessment history
                    to personalize degree and career suggestions.
                  </span>
                </label>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 rounded-lg bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm cursor-pointer mt-2"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Mail className="h-4 w-4 mr-2" />
                  )}
                  Send verification code
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
