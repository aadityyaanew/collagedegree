import mongoose from 'mongoose';

const partnerFaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.PartnerFaq ||
  mongoose.model('PartnerFaq', partnerFaqSchema);
