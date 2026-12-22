import dbConnect from "@/lib/mongodb";
import SeoMeta from "@/models/SeoMeta";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com"
).replace(/\/+$/, "");

/**
 * Strips any accidental trailing "| Compare Degree" or "— Compare Degree"
 * so root layout `title.template` never produces duplicate brand suffixes.
 */
export function cleanTitle(raw = "") {
  return String(raw || "")
    .replace(/\s*[|—–-]\s*Compare\s*Degree\s*$/i, "")
    .trim();
}

export function normalizePath(path = "/") {
  const clean = String(path || "/")
    .split("?")[0]
    .split("#")[0]
    .trim()
    .toLowerCase();
  if (!clean || clean === "/") return "/";
  const withSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function buildAbsoluteUrl(path = "/") {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = normalizePath(path);
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function slugify(text = "") {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Returns a canonical ordered pair key so "a-vs-b" and "b-vs-a" never duplicate.
 */
export function canonicalizePair(slugA = "", slugB = "") {
  const a = slugify(slugA);
  const b = slugify(slugB);
  const [first, second] = [a, b].sort((x, y) => x.localeCompare(y));
  return { first, second, isCanonical: a === first && b === second };
}

/**
 * Fetches an optional Admin-managed SeoMeta override from MongoDB.
 * Returns null cleanly if not configured or DB is temporarily unreachable.
 */
export async function getSeoOverride(path) {
  try {
    await dbConnect();
    const doc = await SeoMeta.findOne({ path: normalizePath(path) }).lean();
    if (!doc) return null;
    return {
      ...doc,
      _id: doc._id.toString(),
      lastVerifiedAt: doc.lastVerifiedAt
        ? new Date(doc.lastVerifiedAt).toISOString()
        : null,
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    };
  } catch {
    return null;
  }
}

/**
 * Builds Next.js Metadata merging Admin SeoMeta overrides with safe defaults.
 */
export function buildPageMetadata({
  path = "/",
  defaultTitle,
  defaultDescription,
  defaultKeywords = [],
  defaultImage = "/heroimg.jpeg",
  defaultType = "website",
  override = null,
}) {
  const normalized = normalizePath(path);
  const title = cleanTitle(override?.seoTitle || defaultTitle);
  const description = (override?.metaDescription || defaultDescription || "").trim();
  const canonical = override?.canonicalUrl
    ? normalizePath(override.canonicalUrl)
    : normalized;
  const ogTitle = cleanTitle(override?.ogTitle || title);
  const ogDescription = (override?.ogDescription || description).trim();
  const rawImage = override?.ogImage || defaultImage;
  const absoluteImage = /^https?:\/\//i.test(rawImage)
    ? rawImage
    : `${SITE_URL}${rawImage.startsWith("/") ? rawImage : `/${rawImage}`}`;

  const keywords = Array.from(
    new Set(
      [
        override?.primaryKeyword,
        ...(Array.isArray(override?.secondaryKeywords)
          ? override.secondaryKeywords
          : []),
        ...defaultKeywords,
      ]
        .map((k) => String(k || "").trim())
        .filter(Boolean)
    )
  );

  const robotsIndex = override ? override.robotsIndex !== false : true;
  const robotsFollow = override ? override.robotsFollow !== false : true;

  return {
    title,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical,
    },
    robots: {
      index: robotsIndex,
      follow: robotsFollow,
      googleBot: {
        index: robotsIndex,
        follow: robotsFollow,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: buildAbsoluteUrl(canonical),
      siteName: "Compare Degree",
      locale: "en_IN",
      type: defaultType,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle(override?.twitterTitle || ogTitle),
      description: (override?.twitterDescription || ogDescription).trim(),
      images: [absoluteImage],
    },
  };
}

/**
 * Internal editorial completeness checklist (NOT a Google ranking score).
 */
export function computeSeoChecklist(entry = {}) {
  const titleLen = String(entry.seoTitle || "").trim().length;
  const descLen = String(entry.metaDescription || "").trim().length;
  const checks = [
    { key: "title", label: "SEO Title present", ok: titleLen > 0 },
    {
      key: "titleLen",
      label: "Title length 30–65 chars",
      ok: titleLen >= 30 && titleLen <= 65,
    },
    { key: "desc", label: "Meta description present", ok: descLen > 0 },
    {
      key: "descLen",
      label: "Description length 110–165 chars",
      ok: descLen >= 110 && descLen <= 165,
    },
    { key: "h1", label: "Primary H1 configured", ok: Boolean(String(entry.h1 || "").trim()) },
    {
      key: "keyword",
      label: "Primary keyword set",
      ok: Boolean(String(entry.primaryKeyword || "").trim()),
    },
    {
      key: "canonical",
      label: "Canonical URL set",
      ok: Boolean(String(entry.canonicalUrl || entry.path || "").trim()),
    },
    {
      key: "ogImage",
      label: "Open Graph image set",
      ok: Boolean(String(entry.ogImage || "").trim()),
    },
  ];
  const passed = checks.filter((c) => c.ok).length;
  return {
    checks,
    passed,
    total: checks.length,
    percent: Math.round((passed / checks.length) * 100),
  };
}
