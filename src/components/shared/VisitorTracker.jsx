"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const VISITOR_KEY = "cd_visitor_id_v1";
const SESSION_KEY = "cd_session_id_v1";
const SESSION_TS_KEY = "cd_session_ts_v1";
const ATTRIBUTION_KEY = "cd_first_attribution_v1";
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
    lastSentRef.current = routeKey;

    const visitorId = getOrCreateVisitorId();
    const { sessionId, isNewSession } = getOrCreateSession();
    const attribution = readAttribution(searchParams, pathname);

    const payload = {
      visitorId,
      sessionId,
      eventType: isNewSession ? "session_start" : "pageview",
      pagePath: pathname,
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
  }, [pathname, searchParams]);

  return null;
}
