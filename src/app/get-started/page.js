import dbConnect from "@/lib/mongodb";
import College from "@/models/College";
import LandingClient from "./LandingClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Free Online Degree Counselling & Fee Comparison",
  description:
    "Compare UGC-DEB approved online MBA, BBA, MCA, BCA, B.Com & M.Com universities in India. Get free 1-on-1 counselling and scholarship support.",
  alternates: {
    canonical: "/get-started",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function GetStartedLandingPage() {
  let universities = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      const dbColleges = await College.find({})
        .select("id name shortName logo naacGrade location order")
        .sort({ order: 1, name: 1 })
        .limit(16)
        .lean();
      universities = dbColleges.map((c) => ({
        id: c.id || c._id.toString(),
        name: c.name || c.shortName,
        shortName: c.shortName || c.name,
        logo: c.logo || "",
        naacGrade: c.naacGrade || "A",
        city: c.location?.city || "Online",
      }));
    }
  } catch (err) {
    console.error("Failed to fetch universities for landing page:", err);
  }

  return <LandingClient universities={universities} />;
}
