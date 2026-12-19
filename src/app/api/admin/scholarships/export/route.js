import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import ScholarshipApplication from "@/models/ScholarshipApplication";

export const dynamic = "force-dynamic";

function escapeCsv(val) {
  const str = String(val ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const filter = {};
    if (type && type !== "all") filter.type = type;
    if (category && category !== "all") filter.category = category;
    if (status && status !== "all") filter.status = status;

    const apps = await ScholarshipApplication.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    const headers = [
      "Reference No",
      "Type",
      "Status",
      "Student Name",
      "Phone",
      "Email",
      "Course",
      "University",
      "Academic %",
      "Category",
      "Family Income",
      "Employment Status",
      "Payment Option",
      "Approved Amount (INR)",
      "Assigned Counsellor",
      "Referrer Name",
      "Referrer Phone",
      "Document URL",
      "Admin Notes",
      "Submitted At",
    ];

    const rows = apps.map((a) =>
      [
        a.referenceNumber,
        a.type,
        a.status,
        a.name,
        a.phone,
        a.email,
        a.course,
        a.university,
        a.percentage,
        a.category,
        a.familyIncome,
        a.employmentStatus,
        a.paymentOption,
        a.approvedAmount || 0,
        a.assignedCounsellor,
        a.referrerName,
        a.referrerPhone,
        a.documentUrl,
        a.adminNotes,
        a.createdAt ? new Date(a.createdAt).toISOString() : "",
      ]
        .map(escapeCsv)
        .join(",")
    );

    const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="compare-degree-scholarships-${new Date()
          .toISOString()
          .slice(0, 10)}.csv"`,
      },
    });
  } catch (error) {
    console.error("Failed to export scholarships CSV:", error);
    return NextResponse.json({ error: "Failed to export CSV" }, { status: 500 });
  }
}
