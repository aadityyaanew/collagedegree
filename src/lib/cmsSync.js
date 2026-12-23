import Lead from "@/models/Lead";
import Student from "@/models/Student";

let isSyncingBatch = false;
let lastBatchSyncAt = 0;

function buildCmsNotes(lead) {
  const details = [];
  if (lead.source) details.push(`Form Source: ${lead.source}`);
  if (lead.city || lead.state) {
    const loc = [lead.city, lead.state].filter((v) => v && v !== "Not specified").join(", ");
    if (loc) details.push(`Location: ${loc}`);
  }
  if (lead.education) details.push(`Education: ${lead.education}`);
  if (lead.stream) details.push(`Stream: ${lead.stream}`);
  if (lead.percentage) details.push(`Percentage: ${lead.percentage}`);
  if (lead.workingStatus) details.push(`Working Status: ${lead.workingStatus}`);
  if (lead.budget) details.push(`Budget: ${lead.budget}`);
  if (lead._id) details.push(`CompareDegree ID: ${lead._id}`);

  if (details.length === 0) return [];

  return [
    {
      date: new Date().toISOString(),
      author: "CompareDegree Portal",
      text: details.join(" | "),
    },
  ];
}

/**
 * Server-side sync helper to forward CompareDegree leads to the CMS CRM.
 * Never throws so a temporary CMS outage does not break public lead forms.
 */
export async function syncLeadToCms(lead, options = {}) {
  const cmsBaseUrl = (process.env.CMS_API_URL || "https://cms.comparedegree.com").replace(/\/+$/, "");
  const webhookSecret = process.env.CMS_WEBHOOK_SECRET || "";
  const siteBaseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com").replace(/\/+$/, "");

  const plain = typeof lead?.toObject === "function" ? lead.toObject() : lead;
  const resolvedPageUrl = String(
    options.pageUrl || plain?.answersSummary?.pageUrl || plain?.pageUrl || siteBaseUrl
  ).trim();

  const payload = {
    externalId: lead._id ? String(lead._id) : undefined,
    name: lead.name,
    mobile: lead.phone,
    email: lead.email || "",
    course: lead.preferredCourse || (lead.targetRole ? `Career Studio - ${lead.targetRole}` : "General Counselling"),
    college: lead.answersSummary?.university || lead.answersSummary?.college || "",
    city: lead.city || "",
    state: lead.state || "",
    education: lead.education || lead.currentQualification || "",
    stream: lead.stream || "",
    percentage: lead.percentage || "",
    workingStatus: lead.workingStatus || "",
    budget: lead.budget || "",
    source: "comparedegree portel",
    originalSource: lead.source || (lead.targetRole || lead.currentQualification ? "Career Studio Signup" : "Website Lead Form"),
    pageUrl: resolvedPageUrl,
    status: "New Lead",
    notes: buildCmsNotes({
      ...plain,
      source: lead.source || (lead.targetRole || lead.currentQualification ? "Career Studio Signup" : "Website Lead Form"),
      education: lead.education || lead.currentQualification || "",
    }),
    punchDate: lead.createdAt ? new Date(lead.createdAt).toISOString() : new Date().toISOString(),
    createdAt: lead.createdAt ? new Date(lead.createdAt).toISOString() : new Date().toISOString(),
  };

  try {
    let res = null;
    let data = {};

    // 1. Prefer authenticated webhook endpoint when available
    if (webhookSecret) {
      res = await fetch(`${cmsBaseUrl}/api/webhooks/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-webhook-secret": webhookSecret,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      data = await res.json().catch(() => ({}));
    }

    // 2. Fallback to /api/leads if /api/webhooks/leads is not yet deployed (HTTP 404)
    if (!res || res.status === 404) {
      res = await fetch(`${cmsBaseUrl}/api/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lead: payload }),
        signal: AbortSignal.timeout(5000),
      });
      data = await res.json().catch(() => ({}));
    }

    if (!res.ok || !data.success) {
      const errMsg = data.error || `CMS returned HTTP ${res.status}`;
      console.error(`[cmsSync] Failed to sync lead ${lead?._id}:`, errMsg);
      if (lead && typeof lead.save === "function") {
        lead.cmsSynced = false;
        lead.cmsSyncError = errMsg;
        await lead.save().catch(() => {});
      }
      return { success: false, error: errMsg };
    }

    const resolvedLeadId = data.leadId || data.primaryLeadId || data.lead?.id || "";

    if (lead && typeof lead.save === "function") {
      lead.cmsSynced = true;
      lead.cmsLeadId = resolvedLeadId;
      lead.cmsSyncError = "";
      lead.cmsSyncedAt = new Date();
      await lead.save().catch(() => {});
    }

    return {
      success: true,
      leadId: resolvedLeadId || null,
      isDuplicate: Boolean(data.isDuplicate),
      assignedCounsellor: data.assignedCounsellor || data.lead?.counsellor || null,
    };
  } catch (err) {
    const errMsg = err?.message || "Network error while contacting CMS";
    console.error(`[cmsSync] Error syncing lead ${lead?._id}:`, errMsg);
    if (lead && typeof lead.save === "function") {
      lead.cmsSynced = false;
      lead.cmsSyncError = errMsg;
      await lead.save().catch(() => {});
    }
    return { success: false, error: errMsg };
  }
}

/**
 * Automatically syncs any unsynced leads in MongoDB to CMS.
 * Uses an in-memory lock + short cooldown to avoid duplicate concurrent runs.
 */
export async function syncUnsyncedLeads({ limit = 20, force = false } = {}) {
  const now = Date.now();
  if (isSyncingBatch) {
    return { skipped: true, reason: "already_running" };
  }
  if (!force && now - lastBatchSyncAt < 30_000) {
    return { skipped: true, reason: "cooldown" };
  }

  isSyncingBatch = true;
  lastBatchSyncAt = now;

  try {
    const unsynced = await Lead.find({ cmsSynced: { $ne: true } })
      .sort({ createdAt: -1 })
      .limit(limit);

    const unsyncedStudents = await Student.find({
      cmsSynced: { $ne: true },
      phone: { $exists: true, $ne: "" },
    })
      .sort({ createdAt: -1 })
      .limit(limit);

    let syncedCount = 0;
    let failedCount = 0;

    for (const lead of [...unsynced, ...unsyncedStudents]) {
      const res = await syncLeadToCms(lead);
      if (res.success) syncedCount++;
      else failedCount++;
    }

    return {
      success: true,
      total: unsynced.length + unsyncedStudents.length,
      syncedCount,
      failedCount,
    };
  } finally {
    isSyncingBatch = false;
  }
}
