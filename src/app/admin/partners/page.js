"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Download,
  Loader2,
  Eye,
  Trash2,
  Plus,
  X,
  Save,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PARTNER_STATUSES } from "@/lib/partnerDefaults";

export default function AdminPartnersPage() {
  const [tab, setTab] = useState("applications"); // applications | faqs
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [apps, setApps] = useState([]);
  const [faqs, setFaqs] = useState([]);

  const [search, setSearch] = useState("");
  const [modelFilter, setModelFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [selectedApp, setSelectedApp] = useState(null);
  const [editState, setEditState] = useState(null);
  const [saving, setSaving] = useState(false);

  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });

  const loadApps = useCallback(async () => {
    try {
      const qs = new URLSearchParams();
      if (modelFilter !== "ALL") qs.set("model", modelFilter);
      if (statusFilter !== "ALL") qs.set("status", statusFilter);
      if (search.trim()) qs.set("q", search.trim());
      const res = await fetch(`/api/admin/partners?${qs.toString()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats || {});
        setApps(data.applications || []);
      }
    } finally {
      setLoading(false);
    }
  }, [modelFilter, statusFilter, search]);

  const loadFaqs = useCallback(async () => {
    const res = await fetch("/api/admin/partners/faqs", { cache: "no-store" });
    if (res.ok) setFaqs(await res.json());
  }, []);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  const openDetail = (app) => {
    setSelectedApp(app);
    setEditState({
      id: app._id,
      partnerId: app.partnerId || "",
      status: app.status || "New Application",
      assignedManager: app.assignedManager || "",
      kycStatus: app.kycStatus || "Pending",
      agreementStatus: app.agreementStatus || "Pending",
      agreementDate: app.agreementDate || "",
      cmsAccessStatus: app.cmsAccessStatus || "Not Issued",
      apsAccessStatus: app.apsAccessStatus || "Not Issued",
      activationDate: app.activationDate || "",
      internalRemarks: app.internalRemarks || "",
    });
  };

  const handleSaveApp = async () => {
    if (!editState) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/partners", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editState),
      });
      if (res.ok) {
        const updated = await res.json();
        setSelectedApp(updated);
        await loadApps();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApp = async (id) => {
    if (!confirm("Delete this partner application?")) return;
    await fetch(`/api/admin/partners?id=${id}`, { method: "DELETE" });
    if (selectedApp?._id === id) setSelectedApp(null);
    loadApps();
  };

  const handleAddFaq = async (e) => {
    e.preventDefault();
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;
    const res = await fetch("/api/admin/partners/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newFaq, order: faqs.length }),
    });
    if (res.ok) {
      setNewFaq({ question: "", answer: "" });
      loadFaqs();
    }
  };

  const handleUpdateFaq = async (faq) => {
    await fetch("/api/admin/partners/faqs", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: faq._id,
        question: faq.question,
        answer: faq.answer,
        order: faq.order || 0,
        active: faq.active !== false,
      }),
    });
    loadFaqs();
  };

  const handleDeleteFaq = async (id) => {
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/admin/partners/faqs?id=${id}`, { method: "DELETE" });
    loadFaqs();
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">Partner Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage LOM, LAM, and Edupreneur applications, onboarding records, and FAQs.
          </p>
        </div>
        <a
          href="/api/admin/partners/export"
          className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-navy text-white text-xs font-semibold hover:bg-navy-light w-fit"
        >
          <Download className="h-4 w-4" /> Export CSV
        </a>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total", value: stats.total || 0 },
          { label: "LOM", value: stats.lom || 0 },
          { label: "LAM", value: stats.lam || 0 },
          { label: "Edupreneurs", value: stats.edupreneur || 0 },
          { label: "New", value: stats.newCount || 0 },
          { label: "Activated", value: stats.activated || 0 },
        ].map((k) => (
          <div key={k.label} className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-[11px] font-semibold uppercase text-slate-400">{k.label}</p>
            <p className="text-2xl font-extrabold text-navy mt-0.5">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {[
          { id: "applications", label: `Applications (${stats.total || 0})` },
          { id: "faqs", label: "Editable FAQs" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              if (t.id === "faqs" && faqs.length === 0) loadFaqs();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === t.id ? "bg-crimson text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "applications" ? (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, phone, email, or ref ID..."
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-navy"
              />
            </div>
            <select
              value={modelFilter}
              onChange={(e) => setModelFilter(e.target.value)}
              className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm"
            >
              <option value="ALL">All Models</option>
              <option value="LOM">LOM</option>
              <option value="LAM">LAM</option>
              <option value="EDUPRENEUR">Edupreneur</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm"
            >
              <option value="ALL">All Statuses</option>
              {PARTNER_STATUSES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-crimson" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Model</th>
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">RM</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {apps.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-navy">{app.fullName}</p>
                          <p className="text-xs text-slate-500">{app.referenceNumber} • {app.phone}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-navy">
                            {app.model}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {[app.city, app.state].filter(Boolean).join(", ") || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-crimson-50 text-crimson">
                            {app.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {app.assignedManager || "Unassigned"}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openDetail(app)}
                            className="p-2 text-slate-500 hover:text-navy rounded-lg"
                            title="Manage"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteApp(app._id)}
                            className="p-2 text-slate-400 hover:text-red-500 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {apps.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-slate-400 text-xs">
                          No partner applications found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Editable FAQs Manager */
        <div className="space-y-5">
          <form onSubmit={handleAddFaq} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="text-sm font-bold text-navy flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-crimson" /> Add New FAQ
            </h2>
            <input
              required
              type="text"
              placeholder="Question"
              value={newFaq.question}
              onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Answer"
              value={newFaq.answer}
              onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 text-sm"
            />
            <Button type="submit" className="bg-crimson hover:bg-crimson-dark text-white rounded-xl text-xs">
              Add FAQ
            </Button>
          </form>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq._id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, question: e.target.value };
                    setFaqs(next);
                  }}
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-sm font-semibold text-navy"
                />
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const next = [...faqs];
                    next[idx] = { ...faq, answer: e.target.value };
                    setFaqs(next);
                  }}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-600"
                />
                <div className="flex items-center justify-end gap-2">
                  <Button type="button" size="sm" variant="outline" onClick={() => handleUpdateFaq(faq)} className="rounded-lg text-xs">
                    <Save className="h-3.5 w-3.5 mr-1" /> Save
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={() => handleDeleteFaq(faq._id)} className="rounded-lg text-xs text-red-500">
                    <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Application Detail & Onboarding Modal */}
      {selectedApp && editState && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <p className="text-xs font-bold text-crimson uppercase">
                  {selectedApp.model} • {selectedApp.referenceNumber}
                </p>
                <h2 className="text-xl font-bold text-navy">{selectedApp.fullName}</h2>
                <p className="text-xs text-slate-500">{selectedApp.email} • {selectedApp.phone}</p>
              </div>
              <button type="button" onClick={() => setSelectedApp(null)} className="p-1.5 text-slate-400 hover:text-navy">
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedApp.documentUrl && (
              <a
                href={selectedApp.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson hover:underline"
              >
                View Uploaded Document: {selectedApp.documentName || "Attachment"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Application Status</label>
                <select value={editState.status} onChange={(e) => setEditState({ ...editState, status: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white">
                  {PARTNER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Partner ID</label>
                <input type="text" placeholder="e.g. CD-P-1001" value={editState.partnerId} onChange={(e) => setEditState({ ...editState, partnerId: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Assigned Relationship Manager</label>
                <input type="text" value={editState.assignedManager} onChange={(e) => setEditState({ ...editState, assignedManager: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">KYC Status</label>
                <select value={editState.kycStatus} onChange={(e) => setEditState({ ...editState, kycStatus: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option>Pending</option><option>Requested</option><option>Verified</option><option>Rejected</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Agreement Status</label>
                <select value={editState.agreementStatus} onChange={(e) => setEditState({ ...editState, agreementStatus: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option>Pending</option><option>Sent</option><option>Completed</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Agreement Date</label>
                <input type="date" value={editState.agreementDate} onChange={(e) => setEditState({ ...editState, agreementDate: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200" />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">CMS Access Status</label>
                <select value={editState.cmsAccessStatus} onChange={(e) => setEditState({ ...editState, cmsAccessStatus: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option>Not Issued</option><option>Pending</option><option>Active</option><option>Revoked</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">APS Access Status</label>
                <select value={editState.apsAccessStatus} onChange={(e) => setEditState({ ...editState, apsAccessStatus: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white">
                  <option>Not Issued</option><option>Pending</option><option>Active</option><option>Revoked</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 mb-1">Account Activation Date</label>
                <input type="date" value={editState.activationDate} onChange={(e) => setEditState({ ...editState, activationDate: e.target.value })} className="w-full h-9 px-2.5 rounded-lg border border-slate-200" />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-600 mb-1">Internal Remarks</label>
                <textarea rows={3} value={editState.internalRemarks} onChange={(e) => setEditState({ ...editState, internalRemarks: e.target.value })} className="w-full p-2.5 rounded-lg border border-slate-200" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Button type="button" variant="outline" onClick={() => setSelectedApp(null)} className="rounded-lg">Close</Button>
              <Button type="button" disabled={saving} onClick={handleSaveApp} className="bg-crimson hover:bg-crimson-dark text-white rounded-lg">
                {saving && <Loader2 className="h-4 w-4 animate-spin mr-1.5" />} Save Updates
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
