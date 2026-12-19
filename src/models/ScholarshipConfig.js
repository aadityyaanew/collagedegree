import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true },
    title: { type: String, required: true },
    shortLabel: { type: String, required: true },
    maxPercent: { type: Number, required: true, default: 10 },
    summary: { type: String, default: "" },
    eligibilityBullets: [{ type: String }],
    iconKey: { type: String, default: "award" },
    accent: { type: String, default: "blue" },
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

const scholarshipConfigSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    programName: {
      type: String,
      default: "Compare Degree Scholarship & Financial Assistance Program",
    },
    maxScholarshipAmount: { type: Number, default: 50000 },
    referralRewardAmount: { type: Number, default: 7000 },
    emiCashbackEnabled: { type: Boolean, default: true },
    categories: [categorySchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ScholarshipConfig ||
  mongoose.model("ScholarshipConfig", scholarshipConfigSchema);
