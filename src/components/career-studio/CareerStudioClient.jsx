"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  Target,
  GraduationCap,
  MessageSquare,
  UserCircle,
  LogOut,
  Menu,
  X,
  Loader2,
  ArrowRight,
  Bookmark,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_ROLES } from "@/lib/careerRoles";
import AuthScreen from "./AuthScreen";
import ResumeBuilderTab from "./ResumeBuilderTab";
import AtsCheckerTab from "./AtsCheckerTab";
import SkillAssessmentTab from "./SkillAssessmentTab";
import RecommendationsTab from "./RecommendationsTab";
import AssistantTab from "./AssistantTab";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "resume", label: "Resume Builder", icon: FileText },
  { id: "ats", label: "ATS Checker", icon: ShieldCheck },
  { id: "assessment", label: "Skill Tests", icon: Target },
  { id: "degrees", label: "Degree Matches", icon: GraduationCap },
  { id: "assistant", label: "Career Advisor", icon: MessageSquare },
  { id: "profile", label: "Profile", icon: UserCircle },
];

export default function CareerStudioClient() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileForm, setProfileForm] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      const res = await fetch("/api/career-studio/dashboard", { cache: "no-store" });
      const json = await res.json();
      setData(json);
      if (json?.student) {
        setProfileForm({
          name: json.student.name || "",
          phone: json.student.phone || "",
          currentQualification: json.student.currentQualification || "Graduate",
          graduationBackground: json.student.graduationBackground || "",
          experienceYears: json.student.experienceYears || 0,
          targetRole: json.student.targetRole || "Data Analyst",
          careerObjective: json.student.careerObjective || "",
          preferredDegreeLevel: json.student.preferredDegreeLevel || "Any",
          preferredMode: json.student.preferredMode || "Online",
          budgetMax: json.student.budgetMax || 300000,
          skills: (json.student.skills || []).join(", "),
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleLogout = async () => {
    await fetch("/api/career-studio/auth/logout", { method: "POST" });
    setData({ authenticated: false });
  };

  const handleToggleSaveCourse = async (slug) => {
    await fetch("/api/career-studio/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toggleSaveCourse: slug }),
    });
    loadDashboard();
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg("");
    try {
      const res = await fetch("/api/career-studio/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileForm),
      });
      if (res.ok) {
        setProfileMsg("Saved. Your degree matches have been refreshed.");
        await loadDashboard();
      }
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fb] gap-2.5 text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-crimson" />
        <span className="text-sm font-medium">Loading Career Studio…</span>
      </div>
    );
  }

  if (!data?.authenticated) {
    return <AuthScreen onAuthenticated={loadDashboard} />;
  }

  const {
    student,
    resumes = [],
    atsScans = [],
    attempts = [],
    recommendations = [],
    leads = [],
  } = data;
  const latestAts = atsScans[0] || null;
  const latestAttempt = attempts[0] || null;
  const currentLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label;

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex text-navy">
      {/* Desktop Clean Light Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-white border-r border-slate-200/90 shrink-0 transition-all duration-200 sticky top-0 h-screen ${
          sidebarCollapsed ? "w-[68px]" : "w-60"
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/80">
          {!sidebarCollapsed && (
            <Link href="/" className="min-w-0 flex items-center">
              <Image
                src="/logo.png"
                alt="Compare Degree"
                width={132}
                height={34}
                style={{ width: "auto" }}
                className="h-7 w-auto object-contain"
                priority
              />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {!sidebarCollapsed && (
            <p className="px-2.5 mb-2 text-[11px] font-medium text-slate-400">
              Career Studio
            </p>
          )}
          <nav className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.label}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-crimson-50 text-crimson font-semibold"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-navy"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-crimson" : "text-slate-400"
                    }`}
                  />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-200/80 space-y-1">
          {!sidebarCollapsed && (
            <div className="px-2.5 py-2 mb-1">
              <p className="text-xs font-semibold text-navy truncate">{student.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{student.email}</p>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-slate-100 hover:text-navy cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0 text-slate-400" />
            {!sidebarCollapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Minimal Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/90 px-4 sm:px-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline">Career Studio</span>
              <ChevronRight className="h-4 w-4 text-slate-300 hidden sm:inline" />
              <h1 className="font-semibold text-navy truncate">{currentLabel}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs text-slate-500">
              Target: <strong className="text-navy font-medium">{student.targetRole}</strong>
            </span>
            <Link
              href="/"
              className="text-xs font-medium text-slate-600 hover:text-navy px-3 py-1.5 rounded-lg border border-slate-200 bg-white transition-colors"
            >
              Website
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/30"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[85%] bg-white border-r border-slate-200 h-full flex flex-col p-4 z-10 shadow-xl">
              <div className="flex items-center justify-between pb-4 mb-3 border-b border-slate-200">
                <Image
                  src="/logo.png"
                  alt="Compare Degree"
                  width={128}
                  height={32}
                  style={{ width: "auto" }}
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-0.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                        active
                          ? "bg-crimson-50 text-crimson font-semibold"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 border-t border-slate-200 pt-4"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          </div>
        )}

        {/* Workspace Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Calm Editorial Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
                <div>
                  <h2 className="text-2xl font-bold text-navy tracking-tight">
                    Good to see you, {student.name?.split(" ")[0]}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {student.currentQualification} · Preparing for{" "}
                    <span className="text-navy font-medium">{student.targetRole}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab("resume")}
                    className="rounded-lg h-9 text-xs font-semibold border-slate-300"
                  >
                    Edit resume
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("assessment")}
                    className="bg-crimson hover:bg-crimson-dark text-white rounded-lg h-9 text-xs font-semibold px-4"
                  >
                    Take skill test
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Clean Metric Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200/90 rounded-xl divide-y lg:divide-y-0 divide-x divide-slate-200/80 overflow-hidden">
                {[
                  {
                    label: "Saved resumes",
                    value: resumes.length,
                    note: resumes.length ? "View or export PDF" : "Create your first",
                    tab: "resume",
                  },
                  {
                    label: "Est. ATS score",
                    value: latestAts ? `${latestAts.overallScore}` : "—",
                    suffix: latestAts ? "/100" : "",
                    note: latestAts ? `${latestAts.keywordMatch}% keyword match` : "Run a resume check",
                    tab: "ats",
                  },
                  {
                    label: "Skill readiness",
                    value: latestAttempt ? `${latestAttempt.readinessScore}` : "—",
                    suffix: latestAttempt ? "/100" : "",
                    note: latestAttempt ? latestAttempt.jobRole : "Not tested yet",
                    tab: "assessment",
                  },
                  {
                    label: "Degree matches",
                    value: recommendations.length,
                    note: "UG & PG programs",
                    tab: "degrees",
                  },
                ].map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setActiveTab(m.tab)}
                    className="p-4 sm:p-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-medium text-slate-500">{m.label}</p>
                    <p className="text-2xl font-bold text-navy mt-1.5 tabular-nums">
                      {m.value}
                      {m.suffix && (
                        <span className="text-sm font-medium text-slate-400">
                          {m.suffix}
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 truncate">{m.note}</p>
                  </button>
                ))}
              </div>

              {/* Two-Column Content */}
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-navy">
                      Top degree matches for you
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab("degrees")}
                      className="text-xs font-medium text-crimson hover:underline cursor-pointer"
                    >
                      See all
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {recommendations.slice(0, 4).map((rec) => (
                      <Link
                        key={rec.id}
                        href={rec.programUrl}
                        className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-navy truncate">
                            {rec.degreeName}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {rec.universityName} · {rec.duration} · {rec.feesLabel}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md shrink-0 tabular-nums">
                          {rec.matchScore}% match
                        </span>
                      </Link>
                    ))}
                    {recommendations.length === 0 && (
                      <p className="px-5 py-6 text-xs text-slate-500">
                        Complete your profile preferences to view matched UG &amp; PG programs.
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-xl overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100">
                    <h3 className="text-sm font-semibold text-navy">Quick checklist</h3>
                  </div>
                  <div className="p-5 space-y-3 text-sm">
                    {[
                      {
                        label: "Save a resume version",
                        done: resumes.length > 0,
                        tab: "resume",
                      },
                      {
                        label: "Check resume ATS alignment",
                        done: atsScans.length > 0,
                        tab: "ats",
                      },
                      {
                        label: "Complete a skill assessment",
                        done: attempts.length > 0,
                        tab: "assessment",
                      },
                      {
                        label: "Shortlist a degree program",
                        done: (student.savedCourses?.length || 0) > 0,
                        tab: "degrees",
                      },
                    ].map((step) => (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => setActiveTab(step.tab)}
                        className="w-full flex items-center justify-between gap-3 py-1 text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                              step.done
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : "border-slate-300"
                            }`}
                          >
                            {step.done && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                          </span>
                          <span
                            className={`text-xs sm:text-sm ${
                              step.done ? "text-slate-400 line-through" : "text-navy font-medium group-hover:text-crimson"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-slate-500" />
                      </button>
                    ))}
                  </div>
                  <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Bookmark className="h-3.5 w-3.5" />
                      {student.savedCourses?.length || 0} saved
                    </span>
                    <span>{leads.length} counselling requests</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "resume" && (
            <ResumeBuilderTab
              student={student}
              resumes={resumes}
              onRefresh={loadDashboard}
            />
          )}

          {activeTab === "ats" && (
            <AtsCheckerTab
              student={student}
              scans={atsScans}
              onRefresh={loadDashboard}
              onGoToBuilder={() => setActiveTab("resume")}
            />
          )}

          {activeTab === "assessment" && (
            <SkillAssessmentTab
              student={student}
              attempts={attempts}
              onRefresh={loadDashboard}
              onGoToDegrees={() => setActiveTab("degrees")}
            />
          )}

          {activeTab === "degrees" && (
            <RecommendationsTab
              recommendations={recommendations}
              savedCourses={student.savedCourses || []}
              onToggleSaveCourse={handleToggleSaveCourse}
            />
          )}

          {activeTab === "assistant" && <AssistantTab student={student} />}

          {activeTab === "profile" && profileForm && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white border border-slate-200/90 rounded-xl p-5 sm:p-7 max-w-2xl space-y-4"
            >
              <div>
                <h2 className="text-lg font-bold text-navy">Profile &amp; preferences</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  These details shape your resume summary and degree recommendations.
                </p>
              </div>
              {profileMsg && (
                <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                  {profileMsg}
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Qualification</label>
                  <select
                    value={profileForm.currentQualification}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, currentQualification: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none"
                  >
                    <option>12th Pass</option>
                    <option>Undergraduate</option>
                    <option>Graduate</option>
                    <option>Working Professional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Background</label>
                  <input
                    type="text"
                    placeholder="e.g. B.Com, BCA, B.Tech"
                    value={profileForm.graduationBackground}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, graduationBackground: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Target role</label>
                  <select
                    value={profileForm.targetRole}
                    onChange={(e) => setProfileForm({ ...profileForm, targetRole: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none"
                  >
                    {ALL_ROLES.map((r) => (
                      <option key={r.name} value={r.name}>{r.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Degree level</label>
                  <select
                    value={profileForm.preferredDegreeLevel}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, preferredDegreeLevel: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none"
                  >
                    <option value="Any">Any (UG / PG)</option>
                    <option value="UG">Undergraduate (UG)</option>
                    <option value="PG">Postgraduate (PG)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Mode</label>
                  <select
                    value={profileForm.preferredMode}
                    onChange={(e) => setProfileForm({ ...profileForm, preferredMode: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none"
                  >
                    <option value="Online">Online</option>
                    <option value="Distance">Distance</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Regular">Regular</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Max budget (INR)</label>
                  <input
                    type="number"
                    value={profileForm.budgetMax}
                    onChange={(e) => setProfileForm({ ...profileForm, budgetMax: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={profileForm.skills}
                  onChange={(e) => setProfileForm({ ...profileForm, skills: e.target.value })}
                  placeholder="Excel, SQL, Python, Communication"
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Career objective</label>
                <textarea
                  rows={3}
                  value={profileForm.careerObjective}
                  onChange={(e) => setProfileForm({ ...profileForm, careerObjective: e.target.value })}
                  className="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={savingProfile}
                className="bg-crimson hover:bg-crimson-dark text-white rounded-lg h-10 px-5 text-sm font-semibold"
              >
                {savingProfile && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Save preferences
              </Button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
