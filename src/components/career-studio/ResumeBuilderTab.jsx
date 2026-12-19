"use client";

import { useState } from "react";
import {
  FileText,
  Wand2,
  Download,
  Save,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_ROLES } from "@/lib/careerRoles";

const TEMPLATES = [
  { id: "executive", label: "Executive Navy", accent: "#0F172A", font: "Arial, Helvetica, sans-serif", twoCol: false },
  { id: "modern", label: "Modern Crimson", accent: "#9E0927", font: "Arial, Helvetica, sans-serif", twoCol: false },
  { id: "minimal", label: "Minimal ATS", accent: "#111827", font: "Arial, Helvetica, sans-serif", twoCol: false },
  { id: "serif", label: "Classic Serif", accent: "#1E293B", font: "Georgia, 'Times New Roman', serif", twoCol: false },
  { id: "twocol", label: "Two-Column Slate", accent: "#334155", font: "Arial, Helvetica, sans-serif", twoCol: true },
  { id: "compact", label: "Compact Tech", accent: "#1E3A5F", font: "'Segoe UI', Arial, sans-serif", twoCol: false },
];

function getTemplateMeta(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}

function createBlankResume(student) {
  return {
    _id: null,
    title: `${student?.targetRole || "Career"} Resume`,
    targetRole: student?.targetRole || "Data Analyst",
    template: "executive",
    personalInfo: {
      fullName: student?.name || "",
      email: student?.email || "",
      phone: student?.phone || "",
      location: "",
      linkedin: "",
      portfolio: "",
    },
    summary: "",
    skills: student?.skills?.length ? student.skills : [],
    education: [
      {
        degree: student?.currentQualification || "",
        institution: "",
        year: "",
        score: "",
      },
    ],
    experience: [{ role: "", company: "", duration: "", highlights: "" }],
    projects: [{ name: "", tech: "", description: "" }],
    certifications: [],
    achievements: [],
  };
}

function normalizeResume(r, student) {
  const base = createBlankResume(student);
  return {
    ...base,
    ...r,
    personalInfo: { ...base.personalInfo, ...(r.personalInfo || {}) },
    education: r.education?.length ? r.education : base.education,
    experience: r.experience?.length ? r.experience : base.experience,
    projects: r.projects?.length ? r.projects : base.projects,
    achievements: Array.isArray(r.achievements) ? r.achievements : [],
  };
}

function extractFieldsFromText(text, prev) {
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d{1,3}[\s-]?)?\d{10}/);
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?/i);
  const cleanSummary = text.replace(/\s+/g, " ").trim().slice(0, 320);
  return {
    ...prev,
    personalInfo: {
      ...prev.personalInfo,
      email: emailMatch ? emailMatch[0] : prev.personalInfo.email,
      phone: phoneMatch ? phoneMatch[0].trim() : prev.personalInfo.phone,
      linkedin: linkedinMatch
        ? linkedinMatch[0].startsWith("http")
          ? linkedinMatch[0]
          : `https://${linkedinMatch[0]}`
        : prev.personalInfo.linkedin,
    },
    summary: prev.summary || cleanSummary,
  };
}

export default function ResumeBuilderTab({ student, resumes = [], onRefresh }) {
  const [draft, setDraft] = useState(() =>
    resumes[0] ? normalizeResume(resumes[0], student) : createBlankResume(student)
  );
  const [skillsInput, setSkillsInput] = useState((draft.skills || []).join(", "));
  const [newAchievement, setNewAchievement] = useState("");
  const [generating, setGenerating] = useState(false);
  const [importing, setImporting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const selectResume = (r) => {
    const norm = normalizeResume(r, student);
    setDraft(norm);
    setSkillsInput((norm.skills || []).join(", "));
    setNotice("");
    setErrorMsg("");
  };

  const handleNew = () => {
    const fresh = createBlankResume(student);
    setDraft(fresh);
    setSkillsInput((fresh.skills || []).join(", "));
    setNotice("");
    setErrorMsg("");
  };

  const handleFileImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setNotice("");
    setErrorMsg("");

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (isPdf) {
      setImporting(true);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/career-studio/parse-resume", {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok || !data.text) {
          setErrorMsg(data.error || "Could not extract text from PDF.");
          return;
        }
        setDraft((prev) => extractFieldsFromText(data.text, prev));
        setNotice(`Imported PDF "${file.name}". Review and refine extracted fields below.`);
      } catch {
        setErrorMsg("PDF import failed. Try uploading a text-based PDF or .txt file.");
      } finally {
        setImporting(false);
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      setDraft((prev) => extractFieldsFromText(text, prev));
      setNotice(`Imported "${file.name}". Review and refine extracted fields below.`);
    };
    reader.readAsText(file);
  };

  const handleGenerateSummary = async () => {
    setGenerating(true);
    setNotice("");
    setErrorMsg("");
    try {
      const skillsArr = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);
      const res = await fetch("/api/career-studio/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate-summary",
          targetRole: draft.targetRole,
          skills: skillsArr,
          experience: draft.experience,
        }),
      });
      const data = await res.json();
      if (res.ok && data.summary) {
        setDraft((prev) => ({ ...prev, summary: data.summary }));
        setNotice("Summary drafted from your factual profile details.");
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice("");
    setErrorMsg("");
    try {
      const skillsArr = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);
      const payload = {
        ...draft,
        skills: skillsArr,
        experience: (draft.experience || []).filter((e) => e.role || e.company || e.highlights),
        projects: (draft.projects || []).filter((p) => p.name || p.description),
        education: (draft.education || []).filter((ed) => ed.degree || ed.institution),
        achievements: (draft.achievements || []).filter(Boolean),
      };
      const isEdit = Boolean(draft._id);
      const res = await fetch("/api/career-studio/resumes", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { ...payload, id: draft._id } : payload),
      });
      const saved = await res.json();
      if (res.ok) {
        setDraft(normalizeResume(saved, student));
        setNotice("Resume saved.");
        onRefresh?.();
      } else {
        setErrorMsg(saved.error || "Failed to save resume.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id || !confirm("Delete this saved resume?")) return;
    await fetch(`/api/career-studio/resumes?id=${id}`, { method: "DELETE" });
    onRefresh?.();
    handleNew();
  };

  // Array helpers
  const updateItem = (field, idx, key, value) => {
    setDraft((prev) => {
      const list = [...(prev[field] || [])];
      list[idx] = { ...list[idx], [key]: value };
      return { ...prev, [field]: list };
    });
  };
  const addItem = (field, emptyObj) => {
    setDraft((prev) => ({ ...prev, [field]: [...(prev[field] || []), emptyObj] }));
  };
  const removeItem = (field, idx) => {
    setDraft((prev) => {
      const next = (prev[field] || []).filter((_, i) => i !== idx);
      return { ...prev, [field]: next };
    });
  };
  const addAchievement = () => {
    const val = newAchievement.trim();
    if (!val) return;
    setDraft((prev) => ({
      ...prev,
      achievements: [...(prev.achievements || []), val],
    }));
    setNewAchievement("");
  };

  const skillsArr = skillsInput.split(",").map((s) => s.trim()).filter(Boolean);
  const tpl = getTemplateMeta(draft.template);

  const handleDownloadPdf = () => {
    const validExp = (draft.experience || []).filter((e) => e.role || e.company || e.highlights);
    const validEdu = (draft.education || []).filter((ed) => ed.degree || ed.institution);
    const validProj = (draft.projects || []).filter((p) => p.name || p.description);
    const validAch = (draft.achievements || []).filter(Boolean);

    const contactLine = [
      draft.personalInfo.email,
      draft.personalInfo.phone,
      draft.personalInfo.location,
      draft.personalInfo.linkedin,
      draft.personalInfo.portfolio,
    ]
      .filter(Boolean)
      .join(" • ");

    const expHtml = validExp.length
      ? `<h2>Experience</h2>${validExp
          .map(
            (e) =>
              `<div class="item"><div class="row"><span>${e.role || ""}${
                e.company ? ` — ${e.company}` : ""
              }</span><span class="muted">${e.duration || ""}</span></div><p>${(
                e.highlights || ""
              ).replace(/\n/g, "<br/>")}</p></div>`
          )
          .join("")}`
      : "";

    const projHtml = validProj.length
      ? `<h2>Projects</h2>${validProj
          .map(
            (p) =>
              `<div class="item"><p><strong>${p.name || ""}</strong>${
                p.tech ? ` <span class="muted">(${p.tech})</span>` : ""
              }</p><p>${(p.description || "").replace(/\n/g, "<br/>")}</p></div>`
          )
          .join("")}`
      : "";

    const eduHtml = validEdu.length
      ? `<h2>Education</h2>${validEdu
          .map(
            (ed) =>
              `<div class="item"><div class="row"><span>${ed.degree || ""}${
                ed.institution ? `, ${ed.institution}` : ""
              }</span><span class="muted">${ed.year || ""}</span></div>${
                ed.score ? `<p class="muted">Score: ${ed.score}</p>` : ""
              }</div>`
          )
          .join("")}`
      : "";

    const achHtml = validAch.length
      ? `<h2>Achievements</h2><ul>${validAch.map((a) => `<li>${a}</li>`).join("")}</ul>`
      : "";

    const skillsHtml = skillsArr.length
      ? `<h2>Skills</h2><div class="skills">${skillsArr.map((s) => `<span>${s}</span>`).join("")}</div>`
      : "";

    const bodyHtml = tpl.twoCol
      ? `<div class="grid"><div class="side">${skillsHtml}${eduHtml}${achHtml}</div><div class="main">${
          draft.summary ? `<h2>Summary</h2><p>${draft.summary}</p>` : ""
        }${expHtml}${projHtml}</div></div>`
      : `${draft.summary ? `<h2>Professional Summary</h2><p>${draft.summary}</p>` : ""}${skillsHtml}${expHtml}${projHtml}${eduHtml}${achHtml}`;

    const win = window.open("", "_blank", "width=920,height=1040");
    if (!win) return;
    win.document.write(`<!doctype html><html><head><title>${
      draft.personalInfo.fullName || draft.title
    }</title><style>
      body{font-family:${tpl.font};color:#1e293b;margin:0;padding:${
      draft.template === "compact" ? "24px" : "36px"
    };line-height:${draft.template === "compact" ? "1.32" : "1.45"};}
      h1{margin:0;color:${tpl.accent};font-size:${draft.template === "compact" ? "22px" : "26px"};}
      .contact{font-size:11.5px;color:#475569;margin:4px 0 16px;padding-bottom:10px;border-bottom:2px solid ${tpl.accent};}
      h2{font-size:12px;text-transform:uppercase;letter-spacing:1px;color:${tpl.accent};border-bottom:1px solid #cbd5e1;padding-bottom:3px;margin:16px 0 8px;}
      p,li{font-size:${draft.template === "compact" ? "11.5px" : "12.5px"};margin:3px 0;}
      ul{padding-left:18px;margin:4px 0;}
      .item{margin-bottom:9px;}
      .row{display:flex;justify-content:space-between;gap:12px;font-weight:bold;font-size:12.5px;}
      .muted{color:#64748b;font-weight:normal;}
      .skills span{display:inline-block;background:#f1f5f9;padding:3px 7px;border-radius:4px;font-size:11px;margin:2px 4px 2px 0;}
      .grid{display:grid;grid-template-columns:34% 62%;gap:4%;}
      @media print { body { padding: 18px; } }
    </style></head><body>
      <h1>${draft.personalInfo.fullName || "Your Name"}</h1>
      <div class="contact">${contactLine}</div>
      ${bodyHtml}
    </body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200/90">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={handleNew} className="rounded-lg h-8 text-xs">
            <Plus className="h-3.5 w-3.5 mr-1" /> New version
          </Button>
          <label className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg border border-slate-200 text-xs font-medium text-navy hover:bg-slate-50 cursor-pointer">
            {importing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-crimson" />
            ) : (
              <Upload className="h-3.5 w-3.5 text-slate-500" />
            )}
            Import PDF / .txt
            <input
              type="file"
              accept=".pdf,.txt,.md,application/pdf,text/plain"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadPdf}
            className="rounded-lg h-8 text-xs border-slate-300"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" /> Export PDF
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={saving}
            onClick={handleSave}
            className="rounded-lg h-8 text-xs bg-crimson hover:bg-crimson-dark text-white"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" /> : <Save className="h-3.5 w-3.5 mr-1.5" />}
            Save resume
          </Button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {errorMsg && (
        <div className="px-3.5 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
          {errorMsg}
        </div>
      )}

      {/* Saved versions */}
      {resumes.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {resumes.map((r) => (
            <div
              key={r._id}
              onClick={() => selectResume(r)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                draft._id === r._id
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{r.title}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(r._id);
                }}
                className="opacity-60 hover:opacity-100 ml-1"
                aria-label="Delete resume"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Editor + Live Preview */}
      <div className="grid xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-6 space-y-5 bg-white p-5 rounded-xl border border-slate-200/90">
          {/* Meta & Role */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Resume title</label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Target role</label>
              <select
                value={draft.targetRole}
                onChange={(e) => setDraft({ ...draft, targetRole: e.target.value })}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm outline-none focus:border-navy"
              >
                {ALL_ROLES.map((r) => (
                  <option key={r.name} value={r.name}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 6 Template Designs */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Template design</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, template: t.id })}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    draft.template === t.id
                      ? "bg-crimson-50 text-crimson border-crimson/50 font-semibold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: t.accent }}
                  />
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact + LinkedIn + Portfolio */}
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-navy">Personal details</h3>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Full name"
                value={draft.personalInfo?.fullName || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, fullName: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <input
                type="email"
                placeholder="Email"
                value={draft.personalInfo?.email || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, email: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={draft.personalInfo?.phone || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, phone: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <input
                type="text"
                placeholder="City, State"
                value={draft.personalInfo?.location || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, location: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <input
                type="url"
                placeholder="LinkedIn URL (linkedin.com/in/...)"
                value={draft.personalInfo?.linkedin || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, linkedin: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <input
                type="url"
                placeholder="Portfolio / GitHub URL (optional)"
                value={draft.personalInfo?.portfolio || ""}
                onChange={(e) =>
                  setDraft({ ...draft, personalInfo: { ...draft.personalInfo, portfolio: e.target.value } })
                }
                className="h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-navy">Summary</label>
              <button
                type="button"
                onClick={handleGenerateSummary}
                disabled={generating}
                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson hover:underline cursor-pointer"
              >
                {generating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />}
                Draft summary
              </button>
            </div>
            <textarea
              rows={3}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              placeholder="Write or draft your factual career summary..."
              className="w-full p-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy resize-none"
            />
          </div>

          {/* Skills */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-semibold text-navy mb-1">
              Skills (comma-separated)
            </label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="Excel, SQL, Python, Power BI, Statistics"
              className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
            />
          </div>

          {/* Multiple Experience Entries */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-navy">
                Experience ({draft.experience?.length || 0})
              </h3>
              <button
                type="button"
                onClick={() => addItem("experience", { role: "", company: "", duration: "", highlights: "" })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add experience
              </button>
            </div>
            {(draft.experience || []).map((exp, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 space-y-2 relative">
                {draft.experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem("experience", idx)}
                    aria-label="Remove experience"
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <div className="grid sm:grid-cols-3 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Role / Title"
                    value={exp.role || ""}
                    onChange={(e) => updateItem("experience", idx, "role", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company || ""}
                    onChange={(e) => updateItem("experience", idx, "company", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="2023 – Present"
                    value={exp.duration || ""}
                    onChange={(e) => updateItem("experience", idx, "duration", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Contributions & outcomes (one per line)..."
                  value={exp.highlights || ""}
                  onChange={(e) => updateItem("experience", idx, "highlights", e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy resize-none"
                />
              </div>
            ))}
          </div>

          {/* Multiple Projects Entries */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-navy">
                Projects ({draft.projects?.length || 0})
              </h3>
              <button
                type="button"
                onClick={() => addItem("projects", { name: "", tech: "", description: "" })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add project
              </button>
            </div>
            {(draft.projects || []).map((proj, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 space-y-2 relative">
                {draft.projects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem("projects", idx)}
                    aria-label="Remove project"
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <div className="grid sm:grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Project title"
                    value={proj.name || ""}
                    onChange={(e) => updateItem("projects", idx, "name", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="Tools / Tech (e.g. SQL, Power BI)"
                    value={proj.tech || ""}
                    onChange={(e) => updateItem("projects", idx, "tech", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="What you built and the result..."
                  value={proj.description || ""}
                  onChange={(e) => updateItem("projects", idx, "description", e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy resize-none"
                />
              </div>
            ))}
          </div>

          {/* Multiple Education Entries */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-navy">
                Education ({draft.education?.length || 0})
              </h3>
              <button
                type="button"
                onClick={() => addItem("education", { degree: "", institution: "", year: "", score: "" })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add education
              </button>
            </div>
            {(draft.education || []).map((ed, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 relative">
                {draft.education.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem("education", idx)}
                    aria-label="Remove education"
                    className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <div className="grid sm:grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Degree (e.g. BBA / MCA)"
                    value={ed.degree || ""}
                    onChange={(e) => updateItem("education", idx, "degree", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="University / College"
                    value={ed.institution || ""}
                    onChange={(e) => updateItem("education", idx, "institution", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="Year (e.g. 2024)"
                    value={ed.year || ""}
                    onChange={(e) => updateItem("education", idx, "year", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                  <input
                    type="text"
                    placeholder="CGPA / Percentage"
                    value={ed.score || ""}
                    onChange={(e) => updateItem("education", idx, "score", e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm outline-none focus:border-navy"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <h3 className="text-xs font-semibold text-navy">
              Achievements ({draft.achievements?.length || 0})
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Top 5% in SQL Hackathon, Merit Scholarship Winner"
                value={newAchievement}
                onChange={(e) => setNewAchievement(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addAchievement();
                  }
                }}
                className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-navy"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addAchievement}
                className="h-9 px-3 rounded-lg text-xs"
              >
                Add
              </Button>
            </div>
            {(draft.achievements || []).length > 0 && (
              <ul className="space-y-1.5">
                {draft.achievements.map((ach, idx) => (
                  <li
                    key={`${ach}-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700"
                  >
                    <span className="truncate">{ach}</span>
                    <button
                      type="button"
                      onClick={() => removeItem("achievements", idx)}
                      className="text-slate-400 hover:text-red-500 cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Live Preview */}
        <div
          className="xl:col-span-6 bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 sm:p-8 min-h-[600px] sticky top-20"
          style={{ fontFamily: tpl.font }}
        >
          <div
            className="pb-3.5 mb-4 border-b-2"
            style={{ borderColor: tpl.accent }}
          >
            <h2
              className={draft.template === "compact" ? "text-xl font-bold" : "text-2xl font-bold"}
              style={{ color: tpl.accent }}
            >
              {draft.personalInfo?.fullName || "Your Full Name"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Target role: {draft.targetRole}
            </p>
            <p className="text-[11px] text-slate-500 mt-1.5 break-all">
              {[
                draft.personalInfo?.email,
                draft.personalInfo?.phone,
                draft.personalInfo?.location,
                draft.personalInfo?.linkedin,
                draft.personalInfo?.portfolio,
              ]
                .filter(Boolean)
                .join("  •  ") || "email@example.com  •  +91 9XXXXXXXXX"}
            </p>
          </div>

          <div className={tpl.twoCol ? "grid sm:grid-cols-12 gap-5" : "space-y-4"}>
            <div className={tpl.twoCol ? "sm:col-span-4 space-y-4" : "space-y-4"}>
              {!tpl.twoCol && draft.summary && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Summary
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{draft.summary}</p>
                </div>
              )}

              {skillsArr.length > 0 && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {skillsArr.map((sk) => (
                      <span key={sk} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {tpl.twoCol && (draft.education || []).some((ed) => ed.degree || ed.institution) && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Education
                  </h3>
                  <div className="space-y-2">
                    {draft.education.filter((ed) => ed.degree || ed.institution).map((ed, idx) => (
                      <div key={idx} className="text-xs">
                        <p className="font-semibold text-navy">{ed.degree}</p>
                        <p className="text-slate-600">{ed.institution}</p>
                        <p className="text-[11px] text-slate-500">
                          {[ed.year, ed.score].filter(Boolean).join(" • ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tpl.twoCol && (draft.achievements || []).length > 0 && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Achievements
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                    {draft.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className={tpl.twoCol ? "sm:col-span-8 space-y-4" : "space-y-4"}>
              {tpl.twoCol && draft.summary && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Summary
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">{draft.summary}</p>
                </div>
              )}

              {(draft.experience || []).some((e) => e.role || e.company || e.highlights) && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Experience
                  </h3>
                  <div className="space-y-2.5">
                    {draft.experience.filter((e) => e.role || e.company || e.highlights).map((e, idx) => (
                      <div key={idx}>
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <p className="font-bold text-navy">
                            {e.role}
                            {e.company ? ` — ${e.company}` : ""}
                          </p>
                          <span className="text-[11px] text-slate-500 shrink-0">{e.duration}</span>
                        </div>
                        {e.highlights && (
                          <p className="text-[11.5px] text-slate-600 whitespace-pre-line mt-0.5 leading-relaxed">
                            {e.highlights}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(draft.projects || []).some((p) => p.name || p.description) && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Projects
                  </h3>
                  <div className="space-y-2">
                    {draft.projects.filter((p) => p.name || p.description).map((p, idx) => (
                      <div key={idx}>
                        <p className="text-xs font-bold text-navy">
                          {p.name}
                          {p.tech ? <span className="font-normal text-slate-500"> ({p.tech})</span> : null}
                        </p>
                        {p.description && (
                          <p className="text-[11.5px] text-slate-600 whitespace-pre-line mt-0.5 leading-relaxed">
                            {p.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!tpl.twoCol && (draft.education || []).some((ed) => ed.degree || ed.institution) && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Education
                  </h3>
                  <div className="space-y-1.5">
                    {draft.education.filter((ed) => ed.degree || ed.institution).map((ed, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="font-semibold text-navy">
                            {ed.degree}
                            {ed.institution ? `, ${ed.institution}` : ""}
                          </p>
                          <span className="text-[11px] text-slate-500 shrink-0">{ed.year}</span>
                        </div>
                        {ed.score && <p className="text-[11px] text-slate-500">Score: {ed.score}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!tpl.twoCol && (draft.achievements || []).length > 0 && (
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 border-b border-slate-200 pb-0.5" style={{ color: tpl.accent }}>
                    Achievements
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                    {draft.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
