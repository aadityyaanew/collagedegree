import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
    title: { type: String, required: true, default: 'My Resume' },
    targetRole: { type: String, default: 'Data Analyst' },
    template: { type: String, default: 'executive' }, // executive, modern, minimal
    personalInfo: {
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      portfolio: { type: String, default: '' },
    },
    summary: { type: String, default: '' },
    skills: [{ type: String }],
    education: [
      {
        degree: String,
        institution: String,
        year: String,
        score: String,
      },
    ],
    experience: [
      {
        role: String,
        company: String,
        duration: String,
        highlights: String,
      },
    ],
    projects: [
      {
        name: String,
        tech: String,
        description: String,
      },
    ],
    certifications: [{ type: String }],
    achievements: [{ type: String }],
  },
  { timestamps: true }
);

if (mongoose.models.Resume && !mongoose.models.Resume.schema.path('achievements')) {
  delete mongoose.models.Resume;
}

export default mongoose.models.Resume || mongoose.model('Resume', resumeSchema);
