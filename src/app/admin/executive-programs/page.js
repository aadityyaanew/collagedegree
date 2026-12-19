"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Edit, Trash2, Loader2, Globe2, Landmark, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImageUpload from "@/components/shared/ImageUpload";

const EMPTY_FORM = {
  title: "",
  university: "",
  category: "iim",
  duration: "",
  format: "Weekend Live + Online",
  fee: "",
  logo: "",
  highlights: "",
  link: "",
  order: 0,
};

const CATEGORY_LABEL = {
  iim: "IIMs & Management",
  iit: "IITs & Tech",
  global: "Global Degrees",
};

const CATEGORY_ICON = {
  iim: Landmark,
  iit: Cpu,
  global: Globe2,
};

export default function AdminExecutiveProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const loadPrograms = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/executive-programs", {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setPrograms(Array.isArray(data) ? data : []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadPrograms();
    };
    run();
    return () => {
      active = false;
    };
  }, [loadPrograms]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || "",
      university: p.university || "",
      category: p.category || "iim",
      duration: p.duration || "",
      format: p.format || "",
      fee: p.fee || "",
      logo: p.logo || "",
      highlights: Array.isArray(p.highlights) ? p.highlights.join("\n") : "",
      link: p.link || "",
      order: p.order || 0,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = Boolean(editingId);
      const res = await fetch("/api/admin/executive-programs", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { ...form, id: editingId } : form),
      });
      if (res.ok) {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_FORM);
        await loadPrograms();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this executive/global program?")) return;
    const res = await fetch(`/api/admin/executive-programs?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setPrograms((prev) => prev.filter((p) => p._id !== id));
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">
            Executive &amp; Global Programs
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Add IIM, IIT, and international online degrees displayed on the
            homepage.
          </p>
        </div>
        <Button
          type="button"
          onClick={openNew}
          className="bg-crimson hover:bg-crimson-dark text-white rounded-xl"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Program
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <h2 className="text-lg font-bold text-navy">
            {editingId ? "Edit Program" : "Add Executive / Global Program"}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                University / Institute Name *
              </label>
              <input
                required
                type="text"
                value={form.university}
                onChange={(e) =>
                  setForm({ ...form, university: e.target.value })
                }
                placeholder="e.g. IIM Indore / IIT Madras"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program / Course Title *
              </label>
              <input
                required
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Executive MBA / Online M.Tech AI"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-crimson"
              >
                <option value="iim">IIMs &amp; Management</option>
                <option value="iit">IITs &amp; Tech</option>
                <option value="global">Global Degrees</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Duration
              </label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g. 24 Months"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program Fee (Optional)
              </label>
              <input
                type="text"
                value={form.fee}
                onChange={(e) => setForm({ ...form, fee: e.target.value })}
                placeholder="e.g. ₹4.5 Lakhs"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Format
              </label>
              <input
                type="text"
                value={form.format}
                onChange={(e) => setForm({ ...form, format: e.target.value })}
                placeholder="e.g. Weekend Live + Campus Immersion"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Details Page Link (Optional)
              </label>
              <input
                type="text"
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                placeholder="/colleges/... or leave blank for Enquiry modal"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Highlights (one bullet per line)
            </label>
            <textarea
              rows={3}
              value={form.highlights}
              onChange={(e) => setForm({ ...form, highlights: e.target.value })}
              placeholder={"Designed for working professionals\nAlumni status included\nPlacement & career assistance"}
              className="w-full p-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-start">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                University Logo (Optional)
              </label>
              <ImageUpload
                folder="executive"
                placeholder="Upload University Logo"
                value={form.logo}
                onChange={(url) => setForm({ ...form, logo: url })}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Order (smaller shows first)
              </label>
              <input
                type="number"
                value={form.order}
                onChange={(e) =>
                  setForm({ ...form, order: Number(e.target.value) || 0 })
                }
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-crimson hover:bg-crimson-dark text-white rounded-xl px-6"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              {editingId ? "Update Program" : "Save Program"}
            </Button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-crimson" />
          </div>
        ) : programs.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            No custom executive/global programs added yet. The homepage shows 3
            starter overview cards until you add your first program.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {programs.map((p) => {
              const Icon = CATEGORY_ICON[p.category] || Landmark;
              return (
                <div
                  key={p._id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-12 w-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                      {p.logo ? (
                        <img
                          src={p.logo}
                          alt={p.university}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <Icon className="h-5 w-5 text-crimson" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy truncate">
                        {p.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {p.university} &middot;{" "}
                        <span className="font-medium text-crimson">
                          {CATEGORY_LABEL[p.category] || p.category}
                        </span>
                        {p.duration ? ` · ${p.duration}` : ""}
                        {p.fee ? ` · ${p.fee}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(p)}
                      className="rounded-lg h-8 text-xs"
                    >
                      <Edit className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p._id)}
                      className="p-1.5 text-slate-400 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
