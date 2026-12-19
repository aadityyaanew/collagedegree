import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import ScholarshipApplication from "@/models/ScholarshipApplication";
import { SCHOLARSHIP_STATUSES } from "@/lib/scholarshipDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const noCacheHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const filter = {};
    if (type && type !== "all") filter.type = type;
    if (category && category !== "all") filter.category = category;
    if (status && status !== "all") filter.status = status;
    if (search && search.trim()) {
      const q = search.trim();
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { phone: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { referenceNumber: { $regex: q, $options: "i" } },
        { course: { $regex: q, $options: "i" } },
        { university: { $regex: q, $options: "i" } },
      ];
    }

    const [applications, allApps] = await Promise.all([
      ScholarshipApplication.find(filter).sort({ createdAt: -1 }).lean(),
      ScholarshipApplication.find({}).select("type status approvedAmount").lean(),
    ]);

    const total = allApps.length;
    const scholarshipsCount = allApps.filter((a) => a.type === "scholarship").length;
    const referralsCount = allApps.filter((a) => a.type === "referral").length;
    const emiCount = allApps.filter((a) => a.type === "emi-cashback").length;
    const approvedCount = allApps.filter((a) =>
      ["Approved", "Admission Completed", "Benefit Processed"].includes(a.status)
    ).length;
    const admissionsCompleted = allApps.filter((a) =>
      ["Admission Completed", "Benefit Processed"].includes(a.status)
    ).length;
    const totalApprovedAmount = allApps.reduce(
      (sum, a) => sum + (Number(a.approvedAmount) || 0),
      0
    );
    const conversionRate =
      total > 0 ? Math.round((admissionsCompleted / total) * 100) : 0;

    return NextResponse.json(
      {
        applications: applications.map((a) => ({
          ...a,
          _id: a._id.toString(),
        })),
        stats: {
          total,
          scholarshipsCount,
          referralsCount,
          emiCount,
          approvedCount,
          admissionsCompleted,
          totalApprovedAmount,
          conversionRate,
        },
      },
      { headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("Failed to fetch scholarship applications:", error);
    return NextResponse.json(
      { error: "Failed to fetch scholarship applications" },
      { status: 500, headers: noCacheHeaders }
    );
  }
}

export async function PUT(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { id, status, assignedCounsellor, approvedAmount, adminNotes } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing application id" }, { status: 400 });
    }

    const update = {};
    if (status && SCHOLARSHIP_STATUSES.includes(status)) update.status = status;
    if (assignedCounsellor !== undefined) update.assignedCounsellor = String(assignedCounsellor).trim();
    if (approvedAmount !== undefined) update.approvedAmount = Math.max(0, Number(approvedAmount) || 0);
    if (adminNotes !== undefined) update.adminNotes = String(adminNotes).trim();

    const updated = await ScholarshipApplication.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    revalidatePath("/admin/scholarships");
    return NextResponse.json(
      { ...updated, _id: updated._id.toString() },
      { headers: noCacheHeaders }
    );
  } catch (error) {
    console.error("Failed to update scholarship application:", error);
    return NextResponse.json(
      { error: "Failed to update application" },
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
      return NextResponse.json({ error: "Missing application id" }, { status: 400 });
    }

    await ScholarshipApplication.findByIdAndDelete(id);
    revalidatePath("/admin/scholarships");

    return NextResponse.json({ success: true }, { headers: noCacheHeaders });
  } catch (error) {
    console.error("Failed to delete scholarship application:", error);
    return NextResponse.json(
      { error: "Failed to delete application" },
      { status: 500, headers: noCacheHeaders }
    );
  }
}
