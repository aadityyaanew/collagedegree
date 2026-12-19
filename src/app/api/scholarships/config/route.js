import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ScholarshipConfig from "@/models/ScholarshipConfig";
import { DEFAULT_SCHOLARSHIP_CONFIG } from "@/lib/scholarshipDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noCacheHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET() {
  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json(DEFAULT_SCHOLARSHIP_CONFIG, {
        headers: noCacheHeaders,
      });
    }

    let config = await ScholarshipConfig.findOne({ key: "default" }).lean();
    if (!config) {
      const created = await ScholarshipConfig.create(DEFAULT_SCHOLARSHIP_CONFIG);
      config = created.toObject();
    }

    return NextResponse.json(config, { headers: noCacheHeaders });
  } catch (error) {
    console.error("Failed to fetch scholarship config:", error);
    return NextResponse.json(DEFAULT_SCHOLARSHIP_CONFIG, {
      headers: noCacheHeaders,
    });
  }
}
