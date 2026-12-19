"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Download,
  Loader2,
  ExternalLink,
  Trash2,
  Settings,
  Save,
  CheckCircle2,
  Award,
  Gift,
  Wallet,
  Users,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCHOLARSHIP_STATUSES } from "@/lib/scholarshipDefaults";

const STATUS_BADGE = {
  "New Application": "bg-blue-50 text-blue-700 border-blue-200",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200",
  "Documents Required": "bg-orange-50 text-orange-700 border-orange-200",
  Eligible: "bg-cyan-50 text-cyan-700 border-cyan-200",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
  "Admission Completed": "bg-purple-50 text-purple-700 border-purple-200",
  "Benefit Processed": "bg-emerald-100 text-emerald-800 border-emerald-300",
};

export default function AdminScholarshipsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedApp, setSelectedApp] = useState(null);
  const [savingApp, setSavingApp] = useState(false);

  const [config, setConfig] = useState(null);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configSaved, setConfigSaved] = useState(false);

  const fetchApplications = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (activeTab !== "all" && activeTab !== "config") {
        params.set("type", activeTab);
      }
      if (categoryFilter !== "all") params.set("category", categoryFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (search.trim()) params.set("search", search.trim());

      const res = await fetch(`/api/admin/scholarships?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications || []);
        setStats(data.stats || {});
      }
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    } finally {
      setLoading(false);
    }
  }, [activeTab, categoryFilter, statusFilter, search]);

  const fetchConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/scholarships/config", {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      }
    } catch (err) {
      console.error("Failed to load config:", err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!active) return;
      if (activeTab === "config") {
        await fetchConfig();
      } else {
        await fetchApplications();
      }
    };
    run();
    return () => {
      active = false;
    };
  }, [activeTab, fetchApplications, fetchConfig]);

  const handleUpdateApp = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    setSavingApp(true);
    try {
      const res = await fetch("/api/admin/scholarships", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedApp._id,
          status: selectedApp.status,
          assignedCounsellor: selectedApp.assignedCounsellor || "",
          approvedAmount: Number(selectedApp.approvedAmount) || 0,
          adminNotes: selectedApp.adminNotes || "",
        }),
      });
      if (res.ok) {
        setSelectedApp(null);
        fetchApplications();
      }
    } finally {
      setSavingApp(false);
    }
  };

  const handleDeleteApp = async (id) => {
    if (!confirm("Delete this application permanently?")) return;
    const res = await fetch(`/api/admin/scholarships?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setApplications((prev) => prev.filter((a) => a._id !== id));
      fetchApplications();
    }
  };

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    if (!config) return;
    setSavingConfig(true);
    setConfigSaved(false);
    try {
      const res = await fetch("/api/admin/scholarships/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      if (res.ok) {
        const updated = await res.json();
        setConfig(updated);
        setConfigSaved(true);
        setTimeout(() => setConfigSaved(false), 3000);
      }
    } finally {
      setSavingConfig(false);
    }
  };

  const exportUrl = `/api/admin/scholarships/export?${new URLSearchParams({
    ...(activeTab !== "all" && activeTab !== "config" ? { type: activeTab } : {}),
    ...(categoryFilter !== "all" ? { category: categoryFilter } : {}),
    ...(statusFilter !== "all" ? { status: statusFilter } : {}),
  }).toString()}`;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy tracking-tight">
            Scholarships &amp; Financial Assistance
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review applications, manage referrals, EMI cashback requests, and
            configure scholarship limits.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {activeTab !== "config" && (
            <a
              href={exportUrl}
              className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-white border border-slate-200 hover:border-navy text-navy text-sm font-semibold transition-colors"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </a>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Applications", value: stats.total ?? 0, icon: Users, color: "text-navy" },
          { label: "Scholarships", value: stats.scholarshipsCount ?? 0, icon: Award, color: "text-crimson" },
          { label: "Referrals", value: stats.referralsCount ?? 0, icon: Gift, color: "text-purple-700" },
          { label: "EMI Cashback", value: stats.emiCount ?? 0, icon: Wallet, color: "text-blue-700" },
          {
            label: "Admission Conv.",
            value: `${stats.conversionRate ?? 0}%`,
            icon: TrendingUp,
            color: "text-emerald-700",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
            <div>
              <p className="text-xs text-slate-500">{card.label}</p>
              <p className="text-xl font-bold text-navy">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "all", label: "All Records" },
          { id: "scholarship", label: "Scholarships" },
          { id: "referral", label: "Referral Rewards" },
          { id: "emi-cashback", label: "EMI Cashback" },
          { id: "config", label: "Configure Program", icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-crimson text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:text-navy"
            }`}
          >
            {tab.icon ? <tab.icon className="h-4 w-4" /> : null}
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "config" ? (
        <form
          onSubmit={handleSaveConfig}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-navy">
                Program Limits &amp; Categories
              </h2>
              <p className="text-xs text-slate-500">
                Changes reflect immediately on /scholarships without editing code.
              </p>
            </div>
            {configSaved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Saved!
              </span>
            )}
          </div>

          {!config ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-crimson" />
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Max Scholarship Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={config.maxScholarshipAmount}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        maxScholarshipAmount: Number(e.target.value),
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Referral Reward Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={config.referralRewardAmount}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        referralRewardAmount: Number(e.target.value),
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-crimson"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 h-10 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-navy cursor-pointer w-full">
                    <input
                      type="checkbox"
                      checked={config.emiCashbackEnabled !== false}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          emiCashbackEnabled: e.target.checked,
                        })
                      }
                    />
                    Enable First EMI Cashback
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                {(config.categories || []).map((cat, idx) => (
                  <div
                    key={cat.slug}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
                  >
                    <div className="grid sm:grid-cols-4 gap-3 items-end">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Title ({cat.slug})
                        </label>
                        <input
                          type="text"
                          value={cat.title}
                          onChange={(e) => {
                            const next = [...config.categories];
                            next[idx] = { ...cat, title: e.target.value };
                            setConfig({ ...config, categories: next });
                          }}
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Max %
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={cat.maxPercent}
                          onChange={(e) => {
                            const next = [...config.categories];
                            next[idx] = {
                              ...cat,
                              maxPercent: Number(e.target.value),
                            };
                            setConfig({ ...config, categories: next });
                          }}
                          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm"
                        />
                      </div>
                      <label className="flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cat.active !== false}
                          onChange={(e) => {
                            const next = [...config.categories];
                            next[idx] = { ...cat, active: e.target.checked };
                            setConfig({ ...config, categories: next });
                          }}
                        />
                        Active
                      </label>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Eligibility Criteria (one bullet per line)
                      </label>
                      <textarea
                        rows={2}
                        value={
                          Array.isArray(cat.eligibilityBullets)
                            ? cat.eligibilityBullets.join("\n")
                            : cat.eligibilityBullets || ""
                        }
                        onChange={(e) => {
                          const next = [...config.categories];
                          next[idx] = {
                            ...cat,
                            eligibilityBullets: e.target.value.split("\n"),
                          };
                          setConfig({ ...config, categories: next });
                        }}
                        className="w-full p-2.5 rounded-lg border border-slate-200 bg-white text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={savingConfig}
                  className="bg-crimson hover:bg-crimson-dark text-white rounded-xl px-6 h-11"
                >
                  {savingConfig ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  Save Configuration
                </Button>
              </div>
            </>
          )}
        </form>
      ) : (
        <>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by ref no, name, phone, course..."
                className="w-full pl-9 pr-4 h-10 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-crimson"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 px-3 bg-white border border-slate-200 rounded-xl text-sm outline-none"
            >
              <option value="all">All Categories</option>
              <option value="merit">Merit-Based</option>
              <option value="defence">Defence Personnel</option>
              <option value="differently-abled">Differently-Abled</option>
              <option value="sports">Sports</option>
              <option value="single-girl-child">Single Girl Child</option>
              <option value="single-mother">Single Mother</option>
              <option value="need-based">Need-Based</option>
              <option value="referral">Referral</option>
              <option value="emi-cashback">EMI Cashback</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 bg-white border border-slate-200 rounded-xl text-sm outline-none"
            >
              <option value="all">All Statuses</option>
              {SCHOLARSHIP_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {loading ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-crimson" />
              </div>
            ) : applications.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-500">
                No scholarship applications found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="text-left px-4 py-3">Ref No</th>
                      <th className="text-left px-4 py-3">Applicant</th>
                      <th className="text-left px-4 py-3">Type / Category</th>
                      <th className="text-left px-4 py-3">Course</th>
                      <th className="text-left px-4 py-3">Status</th>
                      <th className="text-right px-4 py-3">Approved ₹</th>
                      <th className="text-right px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {applications.map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                          {app.referenceNumber}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-navy">{app.name}</p>
                          <p className="text-xs text-slate-500">{app.phone}</p>
                        </td>
                        <td className="px-4 py-3 capitalize text-xs text-slate-700">
                          <span className="font-semibold">{app.type}</span>
                          <div className="text-slate-500">{app.category}</div>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700">
                          {app.course || "—"}
                          {app.university ? (
                            <div className="text-slate-400 truncate max-w-[160px]">
                              {app.university}
                            </div>
                          ) : null}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                              STATUS_BADGE[app.status] ||
                              "bg-slate-100 text-slate-700 border-slate-200"
                            }`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-navy whitespace-nowrap">
                          {app.approvedAmount
                            ? `₹${Number(app.approvedAmount).toLocaleString("en-IN")}`
                            : "—"}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedApp({ ...app })}
                            className="h-8 rounded-lg text-xs"
                          >
                            Review
                          </Button>
                          <button
                            type="button"
                            onClick={() => handleDeleteApp(app._id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 align-middle"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* Review Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white">
              <div>
                <p className="text-xs font-mono text-crimson">
                  {selectedApp.referenceNumber}
                </p>
                <h3 className="text-lg font-bold text-navy">
                  {selectedApp.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleUpdateApp} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <span className="text-slate-400">Phone</span>
                  <p className="font-semibold text-navy">{selectedApp.phone}</p>
                </div>
                <div>
                  <span className="text-slate-400">Email</span>
                  <p className="font-semibold text-navy truncate">
                    {selectedApp.email || "—"}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Course</span>
                  <p className="font-semibold text-navy">
                    {selectedApp.course || "—"}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400">Academic %</span>
                  <p className="font-semibold text-navy">
                    {selectedApp.percentage ? `${selectedApp.percentage}%` : "—"}
                  </p>
                </div>
                {selectedApp.referrerName && (
                  <>
                    <div>
                      <span className="text-slate-400">Referrer</span>
                      <p className="font-semibold text-purple-700">
                        {selectedApp.referrerName}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400">Referrer Phone</span>
                      <p className="font-semibold text-purple-700">
                        {selectedApp.referrerPhone}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {selectedApp.documentUrl && (
                <a
                  href={selectedApp.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View Supporting Document ({selectedApp.documentName || "Open"})
                </a>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Application Status
                  </label>
                  <select
                    value={selectedApp.status}
                    onChange={(e) =>
                      setSelectedApp({ ...selectedApp, status: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {SCHOLARSHIP_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Approved Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={selectedApp.approvedAmount || 0}
                    onChange={(e) =>
                      setSelectedApp({
                        ...selectedApp,
                        approvedAmount: e.target.value,
                      })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assigned Counsellor
                </label>
                <input
                  type="text"
                  value={selectedApp.assignedCounsellor || ""}
                  onChange={(e) =>
                    setSelectedApp({
                      ...selectedApp,
                      assignedCounsellor: e.target.value,
                    })
                  }
                  placeholder="Enter counsellor name"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Notes / Verification Remarks
                </label>
                <textarea
                  rows={3}
                  value={selectedApp.adminNotes || ""}
                  onChange={(e) =>
                    setSelectedApp({
                      ...selectedApp,
                      adminNotes: e.target.value,
                    })
                  }
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedApp(null)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={savingApp}
                  className="bg-crimson hover:bg-crimson-dark text-white rounded-xl px-5"
                >
                  {savingApp ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
