import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true },
    passwordHash: { type: String, required: true },
    currentQualification: { type: String, default: 'Graduate' }, // 12th Pass, Undergraduate, Graduate, Working Professional
    graduationBackground: { type: String, default: '' },
    experienceYears: { type: Number, default: 0 },
    targetRole: { type: String, default: 'Data Analyst' },
    careerObjective: { type: String, default: '' },
    preferredDegreeLevel: { type: String, default: 'Any' }, // Any, UG, PG
    preferredMode: { type: String, default: 'Online' },
    budgetMax: { type: Number, default: 300000 },
    skills: [{ type: String }],
    savedColleges: [{ type: String }],
    savedCourses: [{ type: String }],
    emailVerified: { type: Boolean, default: false },
    consentGiven: { type: Boolean, default: true },
    role: { type: String, default: 'student' },
    lastActiveAt: { type: Date, default: Date.now },
    cmsSynced: { type: Boolean, default: false },
    cmsLeadId: { type: String, default: '' },
    cmsSyncError: { type: String, default: '' },
    cmsSyncedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.models.Student || mongoose.model('Student', studentSchema);
