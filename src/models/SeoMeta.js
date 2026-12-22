import mongoose from "mongoose";

const faqItemSchema = new mongoose.Schema(
  {
    question: { type: String, trim: true, required: true },
    answer: { type: String, trim: true, required: true },
  },
  { _id: false }
);

const seoMetaSchema = new mongoose.Schema(
  {
    // Normalized route path, e.g. "/", "/colleges", "/colleges/muj", "/courses/online-mba"
    path: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    pageType: {
      type: String,
      enum: ["home", "static", "college", "course", "blog", "compare", "guide"],
      default: "static",
    },
    seoTitle: { type: String, trim: true, maxlength: 120, default: "" },
    metaDescription: { type: String, trim: true, maxlength: 260, default: "" },
    h1: { type: String, trim: true, maxlength: 180, default: "" },
    primaryKeyword: { type: String, trim: true, default: "" },
    secondaryKeywords: [{ type: String, trim: true }],
    canonicalUrl: { type: String, trim: true, default: "" },
    robotsIndex: { type: Boolean, default: true },
    robotsFollow: { type: Boolean, default: true },
    ogTitle: { type: String, trim: true, maxlength: 120, default: "" },
    ogDescription: { type: String, trim: true, maxlength: 260, default: "" },
    ogImage: { type: String, trim: true, default: "" },
    twitterTitle: { type: String, trim: true, maxlength: 120, default: "" },
    twitterDescription: { type: String, trim: true, maxlength: 260, default: "" },
    schemaType: { type: String, trim: true, default: "auto" },
    seoContent: { type: String, default: "" },
    faqs: [faqItemSchema],
    authorName: { type: String, trim: true, default: "" },
    reviewerName: { type: String, trim: true, default: "" },
    lastVerifiedAt: { type: Date, default: null },
    includeInSitemap: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.SeoMeta ||
  mongoose.model("SeoMeta", seoMetaSchema);
