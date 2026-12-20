import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PartnerWithUsClient from "@/components/partners/PartnerWithUsClient";
import dbConnect from "@/lib/mongodb";
import PartnerFaq from "@/models/PartnerFaq";
import { DEFAULT_PARTNER_FAQS } from "@/lib/partnerDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Partner With Us — LOM, LAM & Edupreneur Network",
  description:
    "Build your education business with Compare Degree. Join as an LOM Partner, LAM Partner, or independent Edupreneur with CMS, APS, counseling, and marketing support.",
  alternates: { canonical: "/partner-with-us" },
};

export default async function PartnerWithUsPage() {
  let faqs = [];
  try {
    await dbConnect();
    const dbFaqs = await PartnerFaq.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean();
    faqs =
      dbFaqs.length > 0
        ? dbFaqs.map((f) => ({ ...f, _id: f._id.toString() }))
        : DEFAULT_PARTNER_FAQS.map((f, i) => ({ ...f, _id: `default-${i}` }));
  } catch {
    faqs = DEFAULT_PARTNER_FAQS.map((f, i) => ({ ...f, _id: `default-${i}` }));
  }

  return (
    <>
      <Navbar />
      <PartnerWithUsClient initialFaqs={faqs} />
      <Footer />
    </>
  );
}
