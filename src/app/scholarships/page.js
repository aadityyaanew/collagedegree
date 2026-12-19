import ScholarshipsClient from "./ScholarshipsClient";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getBreadcrumbSchema } from "@/lib/schema";
import dbConnect from "@/lib/mongodb";
import ScholarshipConfig from "@/models/ScholarshipConfig";
import College from "@/models/College";
import { DEFAULT_SCHOLARSHIP_CONFIG } from "@/lib/scholarshipDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com";

export const metadata = {
  title:
    "Scholarship & Financial Assistance Program — Up to ₹50,000 | Compare Degree",
  description:
    "Apply for Compare Degree Scholarship & Financial Assistance Program for UG and PG online degrees. Merit, Defence, Differently-Abled, Sports, Single Girl Child, Single Mother, Need-Based support up to ₹50,000, ₹7,000 Referral Rewards, and First EMI Cashback.",
  keywords: [
    "online degree scholarship India",
    "Compare Degree scholarship",
    "MBA online scholarship",
    "defence personnel scholarship",
    "sports scholarship India",
    "single girl child scholarship",
    "need-based financial assistance",
    "EMI cashback offer",
  ],
  alternates: {
    canonical: "/scholarships",
  },
  openGraph: {
    title: "Compare Degree Scholarship & Financial Assistance Program",
    description:
      "Get up to ₹50,000 in scholarship & financial assistance for UGC-approved UG and PG online degree programs.",
    url: `${SITE_URL}/scholarships`,
    siteName: "Compare Degree",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/heroimg.jpeg",
        width: 1200,
        height: 630,
        alt: "Compare Degree Scholarship Program",
      },
    ],
  },
};

export default async function ScholarshipsPage() {
  let config = DEFAULT_SCHOLARSHIP_CONFIG;
  let universities = [];

  try {
    const conn = await dbConnect();
    if (conn) {
      let dbConfig = await ScholarshipConfig.findOne({ key: "default" }).lean();
      if (!dbConfig) {
        const created = await ScholarshipConfig.create(DEFAULT_SCHOLARSHIP_CONFIG);
        dbConfig = created.toObject();
      }
      config = {
        ...dbConfig,
        _id: dbConfig._id?.toString?.() || undefined,
      };

      const dbColleges = await College.find({})
        .select("name shortName")
        .sort({ order: 1, name: 1 })
        .lean();
      universities = dbColleges.map((c) => c.name || c.shortName).filter(Boolean);
    }
  } catch (error) {
    console.error("Failed to load scholarship page data:", error);
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Scholarships", url: "/scholarships" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <ScholarshipsClient config={config} universities={universities} />
      <Footer />
    </>
  );
}
