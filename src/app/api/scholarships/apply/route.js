import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import ScholarshipApplication from "@/models/ScholarshipApplication";
import Lead from "@/models/Lead";
import { generateReferenceNumber } from "@/lib/scholarshipDefaults";
import { notifyAdmin } from "@/lib/adminNotify";
import { syncLeadToCms } from "@/lib/cmsSync";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const type = ["scholarship", "referral", "emi-cashback"].includes(body.type)
      ? body.type
      : "scholarship";

    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Full name and mobile number are required." },
        { status: 400 }
      );
    }

    if (type === "referral" && !(body.referrerName || "").trim()) {
      return NextResponse.json(
        { error: "Referrer name is required for referral submissions." },
        { status: 400 }
      );
    }

    if (type === "referral" && !(body.referrerPhone || "").trim()) {
      return NextResponse.json(
        { error: "Referrer mobile number is required for referral submissions." },
        { status: 400 }
      );
    }

    // Generate unique reference number
    let referenceNumber = generateReferenceNumber(type);
    const exists = await ScholarshipApplication.findOne({ referenceNumber }).lean();
    if (exists) {
      referenceNumber = `${referenceNumber}-${Math.floor(10 + Math.random() * 89)}`;
    }

    const application = new ScholarshipApplication({
      referenceNumber,
      type,
      name,
      phone,
      email: (body.email || "").trim().toLowerCase(),
      course: (body.course || "").trim(),
      university: (body.university || "").trim(),
      percentage: (body.percentage || "").toString().trim(),
      category: (body.category || (type === "referral" ? "referral" : type === "emi-cashback" ? "emi-cashback" : "merit")).trim(),
      familyIncome: (body.familyIncome || "").trim(),
      employmentStatus: (body.employmentStatus || "").trim(),
      defenceDetails: (body.defenceDetails || "").trim(),
      specialEligibility: (body.specialEligibility || "").trim(),
      documentUrl: (body.documentUrl || "").trim(),
      documentName: (body.documentName || "").trim(),
      preferredTime: (body.preferredTime || "").trim(),
      paymentOption: (body.paymentOption || "").trim(),
      notes: (body.notes || "").trim(),
      referrerName: (body.referrerName || "").trim(),
      referrerPhone: (body.referrerPhone || "").trim(),
      referrerEmail: (body.referrerEmail || "").trim().toLowerCase(),
      emiPlan: (body.emiPlan || "").trim(),
      eligibilitySummary: body.eligibilitySummary || null,
      status: "New Application",
    });

    await application.save();

    await notifyAdmin({
      subject: `[${type.toUpperCase()}] ${name} (${referenceNumber})`,
      title:
        type === "referral"
          ? "New Scholarship Referral"
          : type === "emi-cashback"
          ? "New EMI Cashback Request"
          : "New Scholarship Application",
      source: `Scholarships Page (${referenceNumber})`,
      details: {
        "Reference ID": referenceNumber,
        Type: type,
        Name: name,
        Phone: phone,
        Email: application.email,
        Course: application.course,
        University: application.university,
        Category: application.category,
        Percentage: application.percentage,
        "Family Income": application.familyIncome,
        "Referrer Name": application.referrerName,
        "Referrer Phone": application.referrerPhone,
        "EMI Plan": application.emiPlan,
      },
    });

    // Also integrate with existing Lead CRM collection so counselling team sees it immediately
    try {
      const sourceLabel =
        type === "referral"
          ? "Scholarship Referral Program"
          : type === "emi-cashback"
          ? "EMI Cashback Offer"
          : "Scholarship Application";

      const createdLead = await Lead.create({
        name,
        phone,
        email: (body.email || "").trim().toLowerCase(),
        preferredCourse: (body.course || "Online Degree").trim(),
        source: `${sourceLabel} (${referenceNumber})`,
        percentage: (body.percentage || "").toString().trim(),
        workingStatus: (body.employmentStatus || "").trim(),
        answersSummary: {
          referenceNumber,
          type,
          category: application.category,
          university: application.university,
          familyIncome: application.familyIncome,
          referrerName: application.referrerName,
          referrerPhone: application.referrerPhone,
          preferredTime: application.preferredTime,
        },
      });
      await syncLeadToCms(createdLead);
    } catch (leadErr) {
      console.warn("Lead CRM sync skipped:", leadErr?.message);
    }

    revalidatePath("/admin");
    revalidatePath("/admin/leads");
    revalidatePath("/admin/scholarships");

    return NextResponse.json(
      {
        success: true,
        referenceNumber,
        message:
          type === "referral"
            ? "Referral registered successfully! Our team will verify and track your reward status."
            : type === "emi-cashback"
            ? "EMI cashback eligibility request submitted! Our counsellor will reach out shortly."
            : "Scholarship application submitted successfully! Our counselling team will contact you shortly.",
        application: {
          _id: application._id.toString(),
          referenceNumber: application.referenceNumber,
          type: application.type,
          status: application.status,
          category: application.category,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error submitting scholarship application:", error);
    return NextResponse.json(
      { error: "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
