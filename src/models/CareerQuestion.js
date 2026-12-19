import mongoose from 'mongoose';

const careerQuestionSchema = new mongoose.Schema(
  {
    category: { type: String, required: true }, // Technology, Management & Business, Finance
    jobRole: { type: String, required: true, index: true },
    skill: { type: String, required: true },
    difficulty: { type: String, default: 'intermediate' }, // beginner, intermediate, advanced
    format: { type: String, default: 'MCQ' }, // MCQ, Scenario, Technical, Logical
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctOption: { type: Number, required: true },
    explanation: { type: String, default: '' },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.CareerQuestion ||
  mongoose.model('CareerQuestion', careerQuestionSchema);
