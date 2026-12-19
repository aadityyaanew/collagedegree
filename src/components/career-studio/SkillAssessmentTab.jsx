"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Timer,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Loader2,
  Award,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREER_CATEGORIES } from "@/lib/careerRoles";

export default function SkillAssessmentTab({ student, attempts = [], onRefresh, onGoToDegrees }) {
  const [selectedRole, setSelectedRole] = useState(student?.targetRole || "Data Analyst");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [phase, setPhase] = useState("setup"); // setup | testing | result
  const [loading, setLoading] = useState(false);
  const [testData, setTestData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(360);
  const [result, setResult] = useState(attempts[0] || null);

  useEffect(() => {
    if (phase !== "testing" || secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [phase, secondsLeft]);

  const startTest = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/career-studio/assessments?role=${encodeURIComponent(selectedRole)}&difficulty=${difficulty}`
      );
      const data = await res.json();
      if (res.ok) {
        setTestData(data);
        setAnswers({});
        setSecondsLeft(data.timeLimitSeconds || 360);
        setPhase("testing");
      }
    } finally {
      setLoading(false);
    }
  };

  const submitTest = async () => {
    if (!testData) return;
    setLoading(true);
    try {
      const res = await fetch("/api/career-studio/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobRole: testData.jobRole,
          difficulty: testData.difficulty,
          answers,
          durationSeconds: (testData.timeLimitSeconds || 360) - secondsLeft,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        setPhase("result");
        onRefresh?.();
      }
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  if (phase === "testing" && testData) {
    return (
      <div className="space-y-5">
        <div className="sticky top-16 z-20 bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-crimson">
              {testData.category} • {testData.difficulty}
            </p>
            <h2 className="text-base sm:text-lg font-extrabold text-navy">
              {testData.jobRole} Assessment
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy text-white text-xs sm:text-sm font-bold shrink-0">
            <Timer className="h-4 w-4 text-rose-300" />
            {formatTime(secondsLeft)}
          </div>
        </div>

        <div className="space-y-4">
          {testData.questions.map((q, idx) => (
            <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-crimson uppercase tracking-wider">
                  Q{idx + 1} • {q.skill}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {q.format}
                </span>
              </div>
              <p className="text-sm font-semibold text-navy leading-relaxed">{q.question}</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                        selected
                          ? "bg-crimson-50 border-crimson text-navy font-semibold ring-1 ring-crimson/30"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button type="button" variant="outline" onClick={() => setPhase("setup")} className="rounded-xl">
            Cancel
          </Button>
          <Button
            type="button"
            disabled={loading}
            onClick={submitTest}
            className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl px-6 h-11"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Submit &amp; Evaluate
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Start New Assessment Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <h2 className="text-lg font-extrabold text-navy mb-1">
          Start a Skill Assessment
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-5">
          Select a job role and difficulty to generate your timed assessment and career readiness report.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-5">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Job Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-crimson"
            >
              {CAREER_CATEGORIES.map((cat) => (
                <optgroup key={cat.name} label={cat.name}>
                  {cat.roles.map((r) => (
                    <option key={r.name} value={r.name}>{r.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-crimson capitalize"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        <Button
          type="button"
          disabled={loading}
          onClick={startTest}
          className="bg-crimson hover:bg-crimson-dark text-white font-semibold rounded-xl h-11 px-6"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Play className="h-4 w-4 mr-2" />}
          Start Assessment
        </Button>
      </div>

      {/* Career Readiness & Skill Gap Report */}
      {result && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-crimson">
                Career Readiness Report
              </p>
              <h3 className="text-xl font-extrabold text-navy mt-0.5">
                {result.jobRole}{" "}
                <span className="text-sm font-medium text-slate-500 capitalize">
                  ({result.difficulty})
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{result.aiSummary}</p>
            </div>
            <div className="text-center px-5 py-3 rounded-2xl bg-navy text-white shrink-0">
              <p className="text-[10px] uppercase tracking-wider text-slate-300">Readiness</p>
              <p className="text-3xl font-extrabold">
                {result.readinessScore}
                <span className="text-sm text-slate-300 font-medium">/100</span>
              </p>
            </div>
          </div>

          {/* Skill Scores Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Skill-by-Skill Scores
            </h4>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {(result.skillScores || []).map((s) => (
                <div key={s.skill} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-navy">
                    <span>{s.skill}</span>
                    <span className={s.score >= 70 ? "text-emerald-600" : "text-crimson"}>
                      {s.score}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        s.score >= 70 ? "bg-emerald-500" : "bg-crimson"
                      }`}
                      style={{ width: `${s.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strong / Weak */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 flex items-center gap-1.5">
                <Award className="h-4 w-4" /> Strong Skills
              </h4>
              <p className="text-xs sm:text-sm text-emerald-900">
                {result.strongSkills?.length ? result.strongSkills.join(", ") : "Keep practicing to unlock strong badges."}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-crimson mb-2 flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4" /> Needs Improvement
              </h4>
              <p className="text-xs sm:text-sm text-rose-950">
                {result.weakSkills?.length ? result.weakSkills.join(", ") : "No weak skills detected in this attempt!"}
              </p>
            </div>
          </div>

          {/* Roadmap */}
          {result.roadmap?.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                Personalized Improvement Roadmap
              </h4>
              {result.roadmap.map((step) => (
                <p key={step} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{step}</span>
                </p>
              ))}
            </div>
          )}

          {/* Answer Review */}
          {result.answers?.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Question Review &amp; Explanations
              </h4>
              {result.answers.map((a, idx) => (
                <div key={a.questionId || idx} className="p-3.5 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex items-start gap-2 font-semibold text-navy">
                    {a.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-crimson shrink-0 mt-0.5" />
                    )}
                    <span>{a.question}</span>
                  </div>
                  {a.explanation && <p className="text-slate-600 pl-6">{a.explanation}</p>}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="button" variant="outline" onClick={startTest} className="rounded-xl">
              <RotateCcw className="h-4 w-4 mr-1.5" /> Retake Assessment
            </Button>
            <Button type="button" onClick={onGoToDegrees} className="bg-crimson hover:bg-crimson-dark text-white rounded-xl">
              View Recommended Online Degrees
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* History */}
      {attempts.length > 1 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Assessment History
          </h3>
          <div className="space-y-2">
            {attempts.map((a) => (
              <button
                key={a._id}
                type="button"
                onClick={() => setResult(a)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-left cursor-pointer"
              >
                <div>
                  <p className="text-sm font-bold text-navy">{a.jobRole}</p>
                  <p className="text-[11px] text-slate-500 capitalize">
                    {a.difficulty} • {new Date(a.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm font-extrabold text-crimson">
                  {a.readinessScore}/100
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
