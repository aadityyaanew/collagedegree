"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const VISITOR_KEY = "cd_visitor_id_v1";
const SESSION_KEY = "cd_session_id_v1";
const SESSION_TS_KEY = "cd_session_ts_v1";
const ATTRIBUTION_KEY = "cd_first_attribution_v1";
const LEAD_IDENTITY_KEY = "cd_lead_identity_v1";
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

const CMS_BASE = (
  process.env.NEXT_PUBLIC_CMS_API_URL || "https://cms.comparedegree.com"
).replace(/\/+$/, "");

function generateId(prefix) {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 18)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 12)}${Date.now().toString(36)}`;
}

function getOrCreateVisitorId() {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = generateId("v");
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return generateId("v");
  }
}

function getOrCreateSession() {
  try {
    const now = Date.now();
    const existingId = sessionStorage.getItem(SESSION_KEY);
    const lastTs = Number(sessionStorage.getItem(SESSION_TS_KEY) || 0);
    if (existingId && now - lastTs < SESSION_TIMEOUT_MS) {
      sessionStorage.setItem(SESSION_TS_KEY, String(now));
      return { sessionId: existingId, isNewSession: false };
    }
    const newId = generateId("s");
    sessionStorage.setItem(SESSION_KEY, newId);
    sessionStorage.setItem(SESSION_TS_KEY, String(now));
    return { sessionId: newId, isNewSession: true };
  } catch {
    return { sessionId: generateId("s"), isNewSession: true };
  }
}

function detectClickId(params) {
  if (params.get("gclid")) return "gclid";
  if (params.get("fbclid")) return "fbclid";
  if (params.get("msclkid")) return "msclkid";
  return "";
}

function getDeviceType() {
  if (typeof navigator === "undefined") return "Desktop";
  const ua = navigator.userAgent || "";
  if (/ipad|tablet|playbook|silk/i.test(ua)) return "Tablet";
  if (/mobi|iphone|ipod|android.*mobile|windows phone/i.test(ua)) return "Mobile";
  return "Desktop";
}

function readAttribution(searchParams, pathname) {
  const utmSource = searchParams.get("utm_source") || "";
  const utmMedium = searchParams.get("utm_medium") || "";
  const utmCampaign = searchParams.get("utm_campaign") || "";
  const utmTerm = searchParams.get("utm_term") || "";
  const utmContent = searchParams.get("utm_content") || "";
  const clickIdType = detectClickId(searchParams);
  const referrer = typeof document !== "undefined" ? document.referrer || "" : "";

  const current = {
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    clickIdType,
    referrer,
    landingPage: pathname || "/",
  };

  const hasCampaignSignal = Boolean(
    utmSource || utmMedium || utmCampaign || clickIdType
  );

  try {
    const rawSaved = localStorage.getItem(ATTRIBUTION_KEY);
    if (hasCampaignSignal) {
      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
      return current;
    }
    if (rawSaved) {
      const saved = JSON.parse(rawSaved);
      return {
        ...saved,
        // Keep current external referrer if a brand-new referrer brought the user
        referrer: referrer || saved.referrer || "",
      };
    }
    localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
  } catch {}

  return current;
}

function readLeadIdentity() {
  try {
    const raw = localStorage.getItem(LEAD_IDENTITY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.leadId || parsed?.phone || parsed?.email) return parsed;
    }
    // Fallback: pick up existing leads already stored by leadService.js
    const legacyRaw = localStorage.getItem("cc_counselling_leads");
    if (legacyRaw) {
      const list = JSON.parse(legacyRaw);
      const latest = Array.isArray(list) ? list[0] : null;
      if (latest?.phone || latest?.email) {
        return {
          leadId: "",
          phone: latest.phone || "",
          email: latest.email || "",
        };
      }
    }
  } catch {}
  return { leadId: "", phone: "", email: "" };
}

/**
 * Links the current browser visitorId to an already-punched CMS lead so all
 * subsequent website/blog/college visits appear instantly in Lead Activity History.
 */
export function identifyVisitor({ leadId = "", phone = "", email = "" } = {}) {
  if (typeof window === "undefined") return;
  if (!leadId && !phone && !email) return;

  const identity = {
    leadId: leadId ? String(leadId) : "",
    phone: phone ? String(phone) : "",
    email: email ? String(email).trim().toLowerCase() : "",
  };

  try {
    localStorage.setItem(LEAD_IDENTITY_KEY, JSON.stringify(identity));
  } catch {}

  const visitorId = getOrCreateVisitorId();
  try {
    fetch(`${CMS_BASE}/api/webhooks/track-visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "identify",
        visitorId,
        ...identity,
      }),
      keepalive: true,
      mode: "cors",
    }).catch(() => {});
  } catch {}
}

export default function VisitorTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastSentRef = useRef("");

  useEffect(() => {
    // Skip internal admin/login/api pages
    if (
      !pathname ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/login")
    ) {
      return;
    }

    const queryString = searchParams?.toString() || "";
    const routeKey = `${pathname}?${queryString}`;
    if (lastSentRef.current === routeKey) return;

    const visitorId = getOrCreateVisitorId();
    const { sessionId, isNewSession } = getOrCreateSession();
    const attribution = readAttribution(searchParams, pathname);
    const identity = readLeadIdentity();

    // Small delay lets Next.js update document.title for the new route
    const timer = setTimeout(() => {
      lastSentRef.current = routeKey;
      const payload = {
        visitorId,
        sessionId,
        eventType: isNewSession ? "session_start" : "pageview",
        pagePath: pathname,
        pageTitle: typeof document !== "undefined" ? document.title || "" : "",
        landingPage: isNewSession ? pathname : attribution.landingPage || pathname,
        referrer: attribution.referrer || "",
        siteHost: typeof window !== "undefined" ? window.location.hostname : "",
        utmSource: attribution.utmSource || "",
        utmMedium: attribution.utmMedium || "",
        utmCampaign: attribution.utmCampaign || "",
        utmTerm: attribution.utmTerm || "",
        utmContent: attribution.utmContent || "",
        clickIdType: attribution.clickIdType || "",
        deviceType: getDeviceType(),
        leadId: identity.leadId || "",
        phone: identity.phone || "",
        email: identity.email || "",
      };

      try {
        fetch(`${CMS_BASE}/api/webhooks/track-visit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
          mode: "cors",
        }).catch(() => {});
      } catch {}
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return null;
}
