import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutClient from "@/components/about/AboutClient";
import { getBreadcrumbSchema } from "@/lib/schema";
import dbConnect from "@/lib/mongodb";
import College from "@/models/College";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com";

export const metadata = {
  title: "About Compare Degree — Your Future. Your Choice.",
  description:
    "We make discovering, comparing, and choosing the right university and degree easier. Explore educational opportunities and make informed decisions with Compare Degree.",
  keywords: [
    "about compare degree",
    "higher education comparison India",
    "university discovery platform",
    "compare online degrees",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Compare Degree — Your Future. Your Choice.",
    description:
      "Discover, compare, and choose the right university and degree with confidence.",
    url: `${SITE_URL}/about`,
    siteName: "Compare Degree",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/heroimg.jpeg",
        width: 1200,
        height: 630,
        alt: "About Compare Degree",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Compare Degree",
    description: "Your Future. Your Choice.",
    images: ["/heroimg.jpeg"],
  },
};

export default async function AboutPage() {
  let universities = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      const dbColleges = await College.find({})
        .select("id name shortName logo order")
        .sort({ order: 1, name: 1 })
        .limit(10)
        .lean();
      universities = dbColleges.map((c) => ({
        id: c.id || c._id.toString(),
        name: c.name || c.shortName,
        logo: c.logo || "",
      }));
    }
  } catch (err) {
    console.error("Failed to fetch universities for About page:", err);
  }

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <AboutClient universities={universities} />
      <Footer />
    </>
  );
}
