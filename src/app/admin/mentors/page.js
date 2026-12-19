"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Edit, Trash2, Loader2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImageUpload from "@/components/shared/ImageUpload";

const EMPTY_FORM = {
  name: "",
  role: "Senior Career Advisor",
  experience: "",
  expertise: "",
  image: "",
  order: 0,
};

export default function AdminMentorsPage() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const loadMentors = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/mentors", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setMentors(Array.isArray(data) ? data : []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadMentors();
    };
    run();
    return () => {
      active = false;
    };
  }, [loadMentors]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEdit = (m) => {
    setEditingId(m._id);
    setForm({
      name: m.name || "",
      role: m.role || "",
      experience: m.experience || "",
      expertise: m.expertise || "",
      image: m.image || "",
      order: m.order || 0,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = Boolean(editingId);
      const res = await fetch("/api/admin/mentors", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { ...form, id: editingId } : form),
      });
      if (res.ok) {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_FORM);
        await loadMentors();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this mentor?")) return;
    const res = await fetch(`/api/admin/mentors?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMentors((prev) => prev.filter((m) => m._id !== id));
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">
            Academic Experts / Mentors
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Add, edit, or reorder mentors displayed on the homepage.
          </p>
        </div>
        <Button
          type="button"
          onClick={openNew}
          className="bg-crimson hover:bg-crimson-dark text-white rounded-xl"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Mentor
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <h2 className="text-lg font-bold text-navy">
            {editingId ? "Edit Mentor" : "Add New Mentor"}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Aaditya Verma"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Role / Title
              </label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Senior Career Advisor"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Experience
              </label>
              <input
                type="text"
                value={form.experience}
                onChange={(e) =>
                  setForm({ ...form, experience: e.target.value })
                }
                placeholder="e.g. 8+ Years Experience"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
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

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Career Advisor Expert In
            </label>
            <input
              type="text"
              value={form.expertise}
              onChange={(e) => setForm({ ...form, expertise: e.target.value })}
              placeholder="e.g. Online MBA, Executive Programs & Career Growth"
              className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mentor Photo
            </label>
            <ImageUpload
              folder="mentors"
              placeholder="Upload Mentor Photo"
              value={form.image}
              onChange={(url) => setForm({ ...form, image: url })}
            />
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
              {editingId ? "Update Mentor" : "Save Mentor"}
            </Button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-crimson" />
          </div>
        ) : mentors.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            No mentors added yet. The homepage shows 3 default starter mentors
            until you add your first mentor here.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {mentors.map((m) => (
              <div
                key={m._id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-14 w-14 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <UserRound className="h-6 w-6 text-slate-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy truncate">
                      {m.name}
                    </p>
                    <p className="text-xs text-crimson font-medium">
                      {m.role}
                      {m.experience ? ` · ${m.experience}` : ""}
                    </p>
                    {m.expertise && (
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {m.expertise}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => openEdit(m)}
                    className="rounded-lg h-8 text-xs"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Edit
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m._id)}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
