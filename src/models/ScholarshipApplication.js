import mongoose from "mongoose";
import { SCHOLARSHIP_STATUSES } from "@/lib/scholarshipDefaults";

const scholarshipApplicationSchema = new mongoose.Schema(
  {
    referenceNumber: { type: String, required: true, unique: true, index: true },
    type: {
      type: String,
      enum: ["scholarship", "referral", "emi-cashback"],
      default: "scholarship",
      index: true,
    },
    // Student / Applicant Info
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true, lowercase: true },
    course: { type: String, default: "" },
    university: { type: String, default: "" },
    percentage: { type: String, default: "" },
    category: { type: String, default: "merit", index: true },
    familyIncome: { type: String, default: "" },
    employmentStatus: { type: String, default: "" },
    defenceDetails: { type: String, default: "" },
    specialEligibility: { type: String, default: "" },
    documentUrl: { type: String, default: "" },
    documentName: { type: String, default: "" },
    preferredTime: { type: String, default: "" },
    paymentOption: { type: String, default: "" },
    notes: { type: String, default: "" },

    // Referral Fields
    referrerName: { type: String, default: "" },
    referrerPhone: { type: String, default: "" },
    referrerEmail: { type: String, default: "" },

    // EMI Cashback Fields
    emiPlan: { type: String, default: "" },

    // Eligibility checker snapshot (optional)
    eligibilitySummary: { type: mongoose.Schema.Types.Mixed, default: null },

    // Admin Workflow Fields
    status: {
      type: String,
      enum: SCHOLARSHIP_STATUSES,
      default: "New Application",
      index: true,
    },
    assignedCounsellor: { type: String, default: "" },
    approvedAmount: { type: Number, default: 0 },
    adminNotes: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ScholarshipApplication ||
  mongoose.model("ScholarshipApplication", scholarshipApplicationSchema);
