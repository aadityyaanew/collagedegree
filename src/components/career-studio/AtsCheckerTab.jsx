"use client";

import { useState } from "react";
import { ShieldCheck, Wand2, Loader2, Upload, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_ROLES } from "@/lib/careerRoles";

function MetricBar({ label, value }) {
  const color = value >= 75 ? "bg-emerald-500" : value >= 50 ? "bg-amber-500" : "bg-crimson";
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-semibold text-navy">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div className={`h-full ${color} transition-all duration-500`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function AtsCheckerTab({ student, scans = [], onRefresh, onGoToBuilder }) {
  const [targetRole, setTargetRole] = useState(student?.targetRole || "Data Analyst");
  const [resumeTitle, setResumeTitle] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [latestResult, setLatestResult] = useState(scans[0] || null);

  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setResumeTitle(file.name);
    setError("");

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (isPdf) {
      setUploading(true);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/career-studio/parse-resume", {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok || !data.text) {
          setError(data.error || "Could not extract text from PDF.");
          return;
        }
        setResumeText(data.text);
      } catch {
        setError("PDF upload failed. Try pasting text or using a text-based PDF.");
      } finally {
        setUploading(false);
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setResumeText(String(reader.result || ""));
    };
    reader.readAsText(file);
  };

  const handleScan = async (e) => {
    e.preventDefault();
    setError("");
    setScanning(true);
    try {
      const res = await fetch("/api/career-studio/ats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeTitle: resumeTitle || `${targetRole} Resume`,
          targetRole,
          resumeText,
          jobDescription,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Scan failed.");
        return;
      }
      setLatestResult(data);
      onRefresh?.();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Input Form */}
        <form
          onSubmit={handleScan}
          className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-navy">ATS Compatibility Checker</h2>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-navy hover:bg-slate-50 cursor-pointer shrink-0">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-crimson" />
              ) : (
                <Upload className="h-3.5 w-3.5 text-slate-500" />
              )}
              Upload PDF / .txt
              <input
                type="file"
                accept=".pdf,.txt,.md,application/pdf,text/plain"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Role</label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-crimson"
            >
              {ALL_ROLES.map((r) => (
                <option key={r.name} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Paste Resume Content *
            </label>
            <textarea
              required
              rows={7}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume text (Summary, Skills, Experience, Education)..."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson resize-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Paste Job Description (Optional)
            </label>
            <textarea
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description to compare keyword & skill alignment..."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={scanning}
            className="w-full h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold"
          >
            {scanning ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
            Analyze ATS Score
          </Button>

          <p className="text-[11px] text-slate-500">
            Note: ATS scores are estimates generated to help improve clarity and
            keyword relevance—not guaranteed employer ATS results.
          </p>
        </form>

        {/* Result Panel */}
        <div className="lg:col-span-6 space-y-5">
          {latestResult ? (
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Estimated ATS Score
                  </p>
                  <p className="text-4xl font-extrabold text-navy mt-0.5">
                    {latestResult.overallScore}
                    <span className="text-lg text-slate-400 font-semibold">/100</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {latestResult.targetRole} • Engine: {latestResult.sourceEngine === "gemini" ? "Gemini AI" : "Built-in"}
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={onGoToBuilder}
                  className="bg-navy hover:bg-navy-light text-white rounded-xl text-xs h-10 shrink-0"
                >
                  <Wand2 className="h-3.5 w-3.5 mr-1.5" />
                  Edit in builder
                </Button>
              </div>

              <div className="space-y-3">
                <MetricBar label="Keyword Matching" value={latestResult.keywordMatch || 0} />
                <MetricBar label="Skills Matching" value={latestResult.skillsMatch || 0} />
                <MetricBar label="Experience Relevance" value={latestResult.experienceRelevance || 0} />
                <MetricBar label="Education Relevance" value={latestResult.educationRelevance || 0} />
                <MetricBar label="Formatting Score" value={latestResult.formattingScore || 0} />
              </div>

              {latestResult.missingSkills?.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Missing Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {latestResult.missingSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-crimson text-xs font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {latestResult.missingKeywords?.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Missing Keywords
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {latestResult.missingKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {latestResult.suggestions?.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-navy">
                    AI Improvement Suggestions
                  </h3>
                  {latestResult.suggestions.map((tip) => (
                    <p key={tip} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-500">
              <ShieldCheck className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-navy">No ATS scan yet</p>
              <p className="text-xs mt-1">
                Paste your resume and a job description to see your estimated compatibility report.
              </p>
            </div>
          )}

          {/* Previous Scans */}
          {scans.length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Recent Scans
              </h3>
              <div className="space-y-2">
                {scans.slice(0, 5).map((s) => (
                  <button
                    key={s._id}
                    type="button"
                    onClick={() => setLatestResult(s)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-50 border border-slate-100 text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy truncate">{s.resumeTitle}</p>
                      <p className="text-[11px] text-slate-500">{s.targetRole}</p>
                    </div>
                    <span className="text-sm font-extrabold text-crimson shrink-0">
                      {s.overallScore}/100
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
