import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    level: { type: String, required: true }, // e.g., 'UG', 'PG'
    modeOfEducation: { type: String, default: 'Online' }, // e.g., 'Online', 'Distance', 'Regular', 'Hybrid'
    duration: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    slug: { type: String, required: true, unique: true },
    shortName: { type: String },
    avgFees: { type: Number },
    image: { type: String },
    topColleges: [{ type: String }],
    specializations: [{ type: String }],
    subjects: [{ type: String }],
    careers: [{ type: String }],
    // Detailed Online Degree information (all editable via Admin panel)
    eligibility: { type: String, default: '' },
    learningFormat: { type: String, default: '' },
    accreditation: { type: String, default: '' },
    semesters: { type: String, default: '' },
    examMode: { type: String, default: '' },
    emiInfo: { type: String, default: '' },
    avgSalary: { type: String, default: '' },
    admissionProcess: [{ type: String }],
    highlights: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

// Ensure schema changes take effect across Next.js hot reloads
if (
  mongoose.models.Course &&
  (!mongoose.models.Course.schema.path('specializations') ||
    !mongoose.models.Course.schema.path('modeOfEducation') ||
    !mongoose.models.Course.schema.path('learningFormat'))
) {
  delete mongoose.models.Course;
}

export default mongoose.models.Course || mongoose.model('Course', courseSchema);
