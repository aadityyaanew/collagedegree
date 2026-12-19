import mongoose from 'mongoose';

const assessmentAttemptSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
    category: { type: String, required: true }, // Technology, Management & Business, Finance
    jobRole: { type: String, required: true },
    difficulty: { type: String, default: 'intermediate' }, // beginner, intermediate, advanced
    totalQuestions: { type: Number, required: true },
    correctCount: { type: Number, required: true },
    readinessScore: { type: Number, required: true },
    durationSeconds: { type: Number, default: 0 },
    skillScores: [
      {
        skill: String,
        score: Number,
        correct: Number,
        total: Number,
      },
    ],
    strongSkills: [{ type: String }],
    weakSkills: [{ type: String }],
    missingCompetencies: [{ type: String }],
    roadmap: [{ type: String }],
    aiSummary: { type: String, default: '' },
    answers: [
      {
        questionId: String,
        question: String,
        skill: String,
        selectedOption: Number,
        correctOption: Number,
        isCorrect: Boolean,
        explanation: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.AssessmentAttempt ||
  mongoose.model('AssessmentAttempt', assessmentAttemptSchema);
