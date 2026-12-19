"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  Users,
  FileText,
  ShieldCheck,
  Target,
  Download,
  Plus,
  Trash2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREER_CATEGORIES, ALL_ROLES } from "@/lib/careerRoles";

export default function AdminCareerStudioPage() {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState("overview"); // overview | students | questions
  const [savingQ, setSavingQ] = useState(false);
  const [qForm, setQForm] = useState({
    category: "Technology",
    jobRole: "Data Analyst",
    skill: "SQL",
    difficulty: "intermediate",
    format: "MCQ",
    question: "",
    options: ["", "", "", ""],
    correctOption: 0,
    explanation: "",
  });

  const loadAll = useCallback(async () => {
    try {
      const [ovRes, qRes] = await Promise.all([
        fetch("/api/admin/career-studio/overview", { cache: "no-store" }),
        fetch("/api/admin/career-studio/questions", { cache: "no-store" }),
      ]);
      if (ovRes.ok) setOverview(await ovRes.json());
      if (qRes.ok) setQuestions(await qRes.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setSavingQ(true);
    try {
      const res = await fetch("/api/admin/career-studio/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(qForm),
      });
      if (res.ok) {
        setQForm({
          category: "Technology",
          jobRole: "Data Analyst",
          skill: "SQL",
          difficulty: "intermediate",
          format: "MCQ",
          question: "",
          options: ["", "", "", ""],
          correctOption: 0,
          explanation: "",
        });
        await loadAll();
      }
    } finally {
      setSavingQ(false);
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (!confirm("Delete this question?")) return;
    await fetch(`/api/admin/career-studio/questions?id=${id}`, { method: "DELETE" });
    await loadAll();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin mr-2 text-crimson" />
        Loading Career Studio Admin...
      </div>
    );
  }

  const stats = overview?.stats || {};

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-crimson" />
            AI Career Studio Admin
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor students, resumes, ATS scans, assessment performance, and manage custom questions.
          </p>
        </div>
        <a
          href="/api/admin/career-studio/overview?format=csv"
          className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-navy text-white text-xs font-semibold hover:bg-navy-light w-fit"
        >
          <Download className="h-4 w-4" /> Export Students CSV
        </a>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Students", value: stats.totalStudents || 0, icon: Users },
          { label: "Resumes Built", value: stats.totalResumes || 0, icon: FileText },
          { label: "Avg ATS Score", value: `${stats.avgAtsScore || 0}/100`, icon: ShieldCheck },
          { label: "Avg Readiness", value: `${stats.avgReadinessScore || 0}/100`, icon: Target },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="bg-white border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">{k.label}</span>
                <Icon className="h-4 w-4 text-crimson" />
              </div>
              <p className="text-2xl font-extrabold text-navy">{k.value}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {[
          { id: "overview", label: "Recent Assessments" },
          { id: "students", label: `Students (${overview?.students?.length || 0})` },
          { id: "questions", label: `Question Bank (${questions.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
              activeTab === t.id
                ? "bg-crimson text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Difficulty</th>
                  <th className="px-5 py-3">Score</th>
                  <th className="px-5 py-3">Weak Skills</th>
                  <th className="px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(overview?.recentAttempts || []).map((a) => (
                  <tr key={a._id}>
                    <td className="px-5 py-3 font-semibold text-navy">{a.jobRole}</td>
                    <td className="px-5 py-3 capitalize text-slate-600">{a.difficulty}</td>
                    <td className="px-5 py-3 font-bold text-crimson">{a.readinessScore}/100</td>
                    <td className="px-5 py-3 text-xs text-slate-600">
                      {a.weakSkills?.join(", ") || "—"}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {!overview?.recentAttempts?.length && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-slate-400 text-xs">
                      No assessment attempts yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "students" && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Qualification</th>
                  <th className="px-5 py-3">Target Role</th>
                  <th className="px-5 py-3">Budget</th>
                  <th className="px-5 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(overview?.students || []).map((s) => (
                  <tr key={s._id}>
                    <td className="px-5 py-3">
                      <p className="font-semibold text-navy">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.email}</p>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{s.currentQualification}</td>
                    <td className="px-5 py-3 font-medium text-navy">{s.targetRole}</td>
                    <td className="px-5 py-3 text-slate-600">
                      ₹{Number(s.budgetMax || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">
                      {new Date(s.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "questions" && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateQuestion}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-navy flex items-center gap-2">
              <Plus className="h-4 w-4 text-crimson" /> Add Custom Assessment Question
            </h2>
            <div className="grid sm:grid-cols-4 gap-3">
              <select
                value={qForm.category}
                onChange={(e) => setQForm({ ...qForm, category: e.target.value })}
                className="h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {CAREER_CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              <select
                value={qForm.jobRole}
                onChange={(e) => setQForm({ ...qForm, jobRole: e.target.value })}
                className="h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {ALL_ROLES.map((r) => (
                  <option key={r.name} value={r.name}>{r.name}</option>
                ))}
              </select>
              <input
                required
                type="text"
                placeholder="Skill (e.g. SQL)"
                value={qForm.skill}
                onChange={(e) => setQForm({ ...qForm, skill: e.target.value })}
                className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
              />
              <select
                value={qForm.difficulty}
                onChange={(e) => setQForm({ ...qForm, difficulty: e.target.value })}
                className="h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <textarea
              required
              rows={2}
              placeholder="Question text..."
              value={qForm.question}
              onChange={(e) => setQForm({ ...qForm, question: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 text-sm"
            />
            <div className="grid sm:grid-cols-2 gap-3">
              {qForm.options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOption"
                    checked={qForm.correctOption === idx}
                    onChange={() => setQForm({ ...qForm, correctOption: idx })}
                    className="accent-crimson"
                  />
                  <input
                    required
                    type="text"
                    placeholder={`Option ${idx + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const next = [...qForm.options];
                      next[idx] = e.target.value;
                      setQForm({ ...qForm, options: next });
                    }}
                    className="flex-1 h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Explanation shown after submission"
              value={qForm.explanation}
              onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
            />
            <Button type="submit" disabled={savingQ} className="bg-crimson hover:bg-crimson-dark text-white rounded-xl">
              {savingQ && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Save Question
            </Button>
          </form>

          <div className="space-y-3">
            {questions.map((q) => (
              <div key={q._id} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold text-crimson uppercase">
                    {q.jobRole} • {q.skill} • {q.difficulty}
                  </p>
                  <p className="text-sm font-semibold text-navy mt-1">{q.question}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteQuestion(q._id)}
                  className="p-2 text-slate-400 hover:text-red-500 rounded-lg"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
