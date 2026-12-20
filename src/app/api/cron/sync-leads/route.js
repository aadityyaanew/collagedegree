import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { syncUnsyncedLeads } from "@/lib/cmsSync";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    await dbConnect();
    const summary = await syncUnsyncedLeads({ limit: 50, force: true });
    return NextResponse.json(summary);
  } catch (error) {
    console.error("GET /api/cron/sync-leads error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Cron sync failed" },
      { status: 500 }
    );
  }
}
