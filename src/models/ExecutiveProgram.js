import mongoose from "mongoose";

const executiveProgramSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    university: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["iim", "iit", "global"],
      default: "iim",
      index: true,
    },
    duration: { type: String, default: "", trim: true },
    format: { type: String, default: "Online Live", trim: true },
    fee: { type: String, default: "", trim: true },
    logo: { type: String, default: "" },
    highlights: [{ type: String }],
    link: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ExecutiveProgram ||
  mongoose.model("ExecutiveProgram", executiveProgramSchema);
