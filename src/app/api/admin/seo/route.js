import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import SeoMeta from "@/models/SeoMeta";
import { normalizePath, computeSeoChecklist } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noCacheHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

function findDuplicates(entries, field) {
  const map = new Map();
  for (const e of entries) {
    const val = String(e[field] || "").trim().toLowerCase();
    if (!val) continue;
    if (!map.has(val)) map.set(val, []);
    map.get(val).push(e.path);
  }
  const dupes = {};
  for (const [val, paths] of map.entries()) {
    if (paths.length > 1) dupes[val] = paths;
  }
  return dupes;
}

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") || "").trim();
    const pageType = (searchParams.get("pageType") || "").trim();

    const filter = {};
    if (pageType && pageType !== "all") {
      filter.pageType = pageType;
    }
    if (q) {
      filter.$or = [
        { path: { $regex: q, $options: "i" } },
        { seoTitle: { $regex: q, $options: "i" } },
        { primaryKeyword: { $regex: q, $options: "i" } },
      ];
    }

    const items = await SeoMeta.find(filter).sort({ updatedAt: -1 }).lean();
    const enriched = items.map((item) => ({
      ...item,
      _id: item._id.toString(),
      checklist: computeSeoChecklist(item),
    }));

    const duplicateTitles = findDuplicates(items, "seoTitle");
    const duplicateDescriptions = findDuplicates(items, "metaDescription");

    return NextResponse.json(
      {
        items: enriched,
        warnings: {
          duplicateTitles,
          duplicateDescriptions,
        },
      },
      { headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("GET /api/admin/seo error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch SEO entries" },
      { status: 500, headers: noCacheHeaders }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const normalizedPath = normalizePath(body.path || "");
    if (!body.path) {
      return NextResponse.json(
        { error: "Page path is required (e.g. / or /colleges/muj)" },
        { status: 400, headers: noCacheHeaders }
      );
    }

    const payload = {
      path: normalizedPath,
      pageType: body.pageType || "static",
      seoTitle: String(body.seoTitle || "").trim(),
      metaDescription: String(body.metaDescription || "").trim(),
      h1: String(body.h1 || "").trim(),
      primaryKeyword: String(body.primaryKeyword || "").trim(),
      secondaryKeywords: Array.isArray(body.secondaryKeywords)
        ? body.secondaryKeywords.map((k) => String(k).trim()).filter(Boolean)
        : String(body.secondaryKeywords || "")
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
      canonicalUrl: body.canonicalUrl ? normalizePath(body.canonicalUrl) : "",
      robotsIndex: body.robotsIndex !== false,
      robotsFollow: body.robotsFollow !== false,
      ogTitle: String(body.ogTitle || "").trim(),
      ogDescription: String(body.ogDescription || "").trim(),
      ogImage: String(body.ogImage || "").trim(),
      twitterTitle: String(body.twitterTitle || "").trim(),
      twitterDescription: String(body.twitterDescription || "").trim(),
      schemaType: String(body.schemaType || "auto").trim(),
      seoContent: String(body.seoContent || ""),
      faqs: Array.isArray(body.faqs)
        ? body.faqs.filter((f) => f?.question?.trim() && f?.answer?.trim())
        : [],
      authorName: String(body.authorName || "").trim(),
      reviewerName: String(body.reviewerName || "").trim(),
      lastVerifiedAt: body.lastVerifiedAt ? new Date(body.lastVerifiedAt) : null,
      includeInSitemap: body.includeInSitemap !== false,
    };

    const doc = await SeoMeta.findOneAndUpdate(
      { path: normalizedPath },
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    revalidatePath(normalizedPath);
    revalidatePath("/sitemap.xml");

    return NextResponse.json(
      {
        ...doc,
        _id: doc._id.toString(),
        checklist: computeSeoChecklist(doc),
      },
      { status: 201, headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("POST /api/admin/seo error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to save SEO entry" },
      { status: 500, headers: noCacheHeaders }
    );
  }
}

export async function DELETE(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Missing id" },
        { status: 400, headers: noCacheHeaders }
      );
    }
    const deleted = await SeoMeta.findByIdAndDelete(id).lean();
    if (deleted?.path) {
      revalidatePath(deleted.path);
    }
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ success: true }, { headers: noCacheHeaders });
  } catch (error) {
    console.error("DELETE /api/admin/seo error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete SEO entry" },
      { status: 500, headers: noCacheHeaders }
    );
  }
}
