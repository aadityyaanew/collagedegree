import mongoose from 'mongoose';

const atsScanSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
    resumeTitle: { type: String, default: 'Uploaded Resume' },
    targetRole: { type: String, default: '' },
    jobDescription: { type: String, default: '' },
    overallScore: { type: Number, required: true },
    keywordMatch: { type: Number, default: 0 },
    skillsMatch: { type: Number, default: 0 },
    experienceRelevance: { type: Number, default: 0 },
    educationRelevance: { type: Number, default: 0 },
    formattingScore: { type: Number, default: 0 },
    missingKeywords: [{ type: String }],
    missingSkills: [{ type: String }],
    suggestions: [{ type: String }],
    improvedSummary: { type: String, default: '' },
    sourceEngine: { type: String, default: 'built-in' }, // gemini | built-in
  },
  { timestamps: true }
);

export default mongoose.models.AtsScan || mongoose.model('AtsScan', atsScanSchema);
