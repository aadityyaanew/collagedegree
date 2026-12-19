import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import ScholarshipConfig from "@/models/ScholarshipConfig";
import { DEFAULT_SCHOLARSHIP_CONFIG } from "@/lib/scholarshipDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await dbConnect();
    let config = await ScholarshipConfig.findOne({ key: "default" }).lean();
    if (!config) {
      const created = await ScholarshipConfig.create(DEFAULT_SCHOLARSHIP_CONFIG);
      config = created.toObject();
    }
    return NextResponse.json(config);
  } catch (error) {
    console.error("Failed to load scholarship config:", error);
    return NextResponse.json(
      { error: "Failed to load scholarship config" },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const update = {
      programName: body.programName || DEFAULT_SCHOLARSHIP_CONFIG.programName,
      maxScholarshipAmount: Math.max(0, Number(body.maxScholarshipAmount) || 50000),
      referralRewardAmount: Math.max(0, Number(body.referralRewardAmount) || 7000),
      emiCashbackEnabled: Boolean(body.emiCashbackEnabled),
    };

    if (Array.isArray(body.categories)) {
      update.categories = body.categories.map((cat) => ({
        slug: String(cat.slug || "").trim(),
        title: String(cat.title || "").trim(),
        shortLabel: String(cat.shortLabel || "").trim(),
        maxPercent: Math.max(0, Math.min(100, Number(cat.maxPercent) || 0)),
        summary: String(cat.summary || "").trim(),
        eligibilityBullets: Array.isArray(cat.eligibilityBullets)
          ? cat.eligibilityBullets.map((b) => String(b).trim()).filter(Boolean)
          : String(cat.eligibilityBullets || "")
              .split("\n")
              .map((b) => b.trim())
              .filter(Boolean),
        iconKey: cat.iconKey || "award",
        accent: cat.accent || "blue",
        active: cat.active !== false,
      }));
    }

    const updated = await ScholarshipConfig.findOneAndUpdate(
      { key: "default" },
      { $set: update },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    revalidatePath("/scholarships");
    revalidatePath("/admin/scholarships");

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update scholarship config:", error);
    return NextResponse.json(
      { error: "Failed to update scholarship config" },
      { status: 500 }
    );
  }
}
