"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Globe,
  X,
  Save,
  Loader2,
} from "lucide-react";

const PAGE_TYPES = [
  "home",
  "static",
  "college",
  "course",
  "blog",
  "compare",
  "guide",
];

const EMPTY_FORM = {
  path: "/",
  pageType: "static",
  seoTitle: "",
  metaDescription: "",
  h1: "",
  primaryKeyword: "",
  secondaryKeywords: "",
  canonicalUrl: "",
  robotsIndex: true,
  robotsFollow: true,
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  twitterTitle: "",
  twitterDescription: "",
  schemaType: "auto",
  seoContent: "",
  authorName: "",
  reviewerName: "",
  lastVerifiedAt: "",
  includeInSitemap: true,
};

export default function AdminSeoPage() {
  const [items, setItems] = useState([]);
  const [warnings, setWarnings] = useState({
    duplicateTitles: {},
    duplicateDescriptions: {},
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadEntries = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("q", search.trim());
      if (typeFilter !== "all") params.set("pageType", typeFilter);
      const res = await fetch(`/api/admin/seo?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok) {
        setItems(data.items || []);
        setWarnings(
          data.warnings || { duplicateTitles: {}, duplicateDescriptions: {} }
        );
      }
    } catch {
      setError("Failed to load SEO entries.");
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    if (typeFilter !== "all") params.set("pageType", typeFilter);
    fetch(`/api/admin/seo?${params.toString()}`, { cache: "no-store" })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!active) return;
        if (ok) {
          setItems(data.items || []);
          setWarnings(
            data.warnings || { duplicateTitles: {}, duplicateDescriptions: {} }
          );
        }
      })
      .catch(() => {
        if (active) setError("Failed to load SEO entries.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, typeFilter]);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setError("");
    setFormOpen(true);
  };

  const openEdit = (item) => {
    setForm({
      path: item.path || "/",
      pageType: item.pageType || "static",
      seoTitle: item.seoTitle || "",
      metaDescription: item.metaDescription || "",
      h1: item.h1 || "",
      primaryKeyword: item.primaryKeyword || "",
      secondaryKeywords: Array.isArray(item.secondaryKeywords)
        ? item.secondaryKeywords.join(", ")
        : "",
      canonicalUrl: item.canonicalUrl || "",
      robotsIndex: item.robotsIndex !== false,
      robotsFollow: item.robotsFollow !== false,
      ogTitle: item.ogTitle || "",
      ogDescription: item.ogDescription || "",
      ogImage: item.ogImage || "",
      twitterTitle: item.twitterTitle || "",
      twitterDescription: item.twitterDescription || "",
      schemaType: item.schemaType || "auto",
      seoContent: item.seoContent || "",
      authorName: item.authorName || "",
      reviewerName: item.reviewerName || "",
      lastVerifiedAt: item.lastVerifiedAt
        ? String(item.lastVerifiedAt).slice(0, 10)
        : "",
      includeInSitemap: item.includeInSitemap !== false,
    });
    setError("");
    setFormOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.path.trim()) {
      setError("Page path is required.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save SEO config.");
        return;
      }
      setFormOpen(false);
      await loadEntries();
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!confirm(`Delete SEO override for "${item.path}"?`)) return;
    await fetch(`/api/admin/seo?id=${item._id}`, { method: "DELETE" });
    await loadEntries();
  };

  const dupTitleCount = Object.keys(warnings.duplicateTitles || {}).length;
  const dupDescCount = Object.keys(warnings.duplicateDescriptions || {}).length;

  const titleLen = form.seoTitle.trim().length;
  const descLen = form.metaDescription.trim().length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy flex items-center gap-2">
            <Globe className="h-6 w-6 text-crimson" />
            <span>Dynamic SEO CMS</span>
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage titles, meta descriptions, canonicals, robots directives, Open Graph tags, and sitemap visibility for every public route.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson hover:bg-crimson-dark text-white text-sm font-semibold shadow-sm cursor-pointer self-start"
        >
          <Plus className="h-4 w-4" />
          Add / Override Page SEO
        </button>
      </div>

      {/* Duplicate Warnings */}
      {(dupTitleCount > 0 || dupDescCount > 0) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            SEO Checklist Warnings
          </p>
          {dupTitleCount > 0 && (
            <p>{dupTitleCount} duplicate SEO title(s) detected across managed pages.</p>
          )}
          {dupDescCount > 0 && (
            <p>{dupDescCount} duplicate meta description(s) detected across managed pages.</p>
          )}
        </div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by path (/colleges/...), title, or keyword..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-crimson"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-crimson"
        >
          <option value="all">All Page Types</option>
          {PAGE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Create / Edit Modal */}
      {formOpen && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-navy">
              SEO Configuration — {form.path || "/"}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* Live Google Snippet Preview */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Search Snippet Preview
            </p>
            <p className="text-xs text-emerald-700 truncate">
              https://comparedegree.com{form.canonicalUrl || form.path || "/"}
            </p>
            <p className="text-base font-medium text-blue-700 truncate">
              {form.seoTitle || "Page Title"} | Compare Degree
            </p>
            <p className="text-xs text-slate-600 line-clamp-2">
              {form.metaDescription || "Meta description preview will appear here..."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                URL Path / Slug *
              </label>
              <input
                required
                type="text"
                value={form.path}
                onChange={(e) => setForm((p) => ({ ...p, path: e.target.value }))}
                placeholder="/colleges/manipal-university-jaipur"
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Page Type
              </label>
              <select
                value={form.pageType}
                onChange={(e) => setForm((p) => ({ ...p, pageType: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white outline-none focus:border-crimson"
              >
                {PAGE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <div className="flex justify-between mb-1">
                <label className="font-semibold text-slate-700">SEO Title</label>
                <span className={titleLen >= 30 && titleLen <= 65 ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {titleLen} / 60–65 chars recommended
                </span>
              </div>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm((p) => ({ ...p, seoTitle: e.target.value }))}
                placeholder="Compare Online Universities in India – Fees, Courses & Admissions"
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div className="md:col-span-2">
              <div className="flex justify-between mb-1">
                <label className="font-semibold text-slate-700">Meta Description</label>
                <span className={descLen >= 110 && descLen <= 165 ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {descLen} / 110–165 chars recommended
                </span>
              </div>
              <textarea
                rows={3}
                value={form.metaDescription}
                onChange={(e) => setForm((p) => ({ ...p, metaDescription: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">H1 Heading</label>
              <input
                type="text"
                value={form.h1}
                onChange={(e) => setForm((p) => ({ ...p, h1: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Canonical URL Path</label>
              <input
                type="text"
                value={form.canonicalUrl}
                onChange={(e) => setForm((p) => ({ ...p, canonicalUrl: e.target.value }))}
                placeholder="Leave blank for self-referencing canonical"
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Primary Keyword</label>
              <input
                type="text"
                value={form.primaryKeyword}
                onChange={(e) => setForm((p) => ({ ...p, primaryKeyword: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Secondary Keywords (comma-separated)</label>
              <input
                type="text"
                value={form.secondaryKeywords}
                onChange={(e) => setForm((p) => ({ ...p, secondaryKeywords: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Open Graph Image URL</label>
              <input
                type="text"
                value={form.ogImage}
                onChange={(e) => setForm((p) => ({ ...p, ogImage: e.target.value }))}
                placeholder="/heroimg.jpeg or https://..."
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Last Verified Date</label>
              <input
                type="date"
                value={form.lastVerifiedAt}
                onChange={(e) => setForm((p) => ({ ...p, lastVerifiedAt: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Author Name</label>
              <input
                type="text"
                value={form.authorName}
                onChange={(e) => setForm((p) => ({ ...p, authorName: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Reviewer Name</label>
              <input
                type="text"
                value={form.reviewerName}
                onChange={(e) => setForm((p) => ({ ...p, reviewerName: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 outline-none focus:border-crimson"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-2 text-xs text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.robotsIndex}
                onChange={(e) => setForm((p) => ({ ...p, robotsIndex: e.target.checked }))}
                className="accent-crimson"
              />
              <span>Index (allow search engines)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.robotsFollow}
                onChange={(e) => setForm((p) => ({ ...p, robotsFollow: e.target.checked }))}
                className="accent-crimson"
              />
              <span>Follow links</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeInSitemap}
                onChange={(e) => setForm((p) => ({ ...p, includeInSitemap: e.target.checked }))}
                className="accent-crimson"
              />
              <span>Include in Sitemap</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-crimson hover:bg-crimson-dark text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Save SEO Config
            </button>
          </div>
        </form>
      )}

      {/* Entries List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        {loading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-crimson" />
            Loading SEO entries...
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No custom SEO overrides yet. All pages use smart dynamic defaults — click <strong>Add / Override Page SEO</strong> to customize any route.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[760px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                  <th className="py-3 px-4">Path</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">SEO Title</th>
                  <th className="py-3 px-4">Index</th>
                  <th className="py-3 px-4">Checklist</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono font-semibold text-navy">
                      {item.path}
                    </td>
                    <td className="py-3 px-4 capitalize text-slate-600">
                      {item.pageType}
                    </td>
                    <td className="py-3 px-4 text-slate-700 max-w-[260px] truncate">
                      {item.seoTitle || <span className="text-slate-400 italic">Using default</span>}
                    </td>
                    <td className="py-3 px-4">
                      {item.robotsIndex !== false ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
                          <CheckCircle2 className="h-3 w-3" /> Index
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">
                          Noindex
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {item.checklist?.passed ?? 0}/{item.checklist?.total ?? 8} ({item.checklist?.percent ?? 0}%)
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          title="Edit"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
