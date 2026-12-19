import mongoose from "mongoose";

const mentorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: "Career Advisor", trim: true },
    experience: { type: String, default: "", trim: true },
    expertise: { type: String, default: "", trim: true },
    image: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Mentor || mongoose.model("Mentor", mentorSchema);
