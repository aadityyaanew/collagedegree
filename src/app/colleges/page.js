import dbConnect from "@/lib/mongodb";
import College from "@/models/College";
import CollegesClient from "./CollegesClient";
import { getItemListSchema, getBreadcrumbSchema } from "@/lib/schema";
import { getSeoOverride, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const override = await getSeoOverride("/colleges");
  return buildPageMetadata({
    path: "/colleges",
    defaultTitle: "Top Online Universities & Colleges in India — Fees, Rankings & Approvals",
    defaultDescription:
      "Explore and compare accredited online universities and colleges across India. Check fees, available programmes, approvals, rankings, and placement details where verified.",
    defaultKeywords: [
      "online universities in India",
      "top colleges in India",
      "UGC-DEB approved universities",
      "NAAC accredited universities",
      "university fees comparison",
      "online MBA universities",
    ],
    defaultImage: "/heroimg.jpeg",
    override,
  });
}

export default async function CollegesPage() {
  let initialColleges = [];
  try {
    await dbConnect();
    const dbColleges = await College.find({}).sort({ order: 1, createdAt: -1 }).lean();
    if (dbColleges && dbColleges.length > 0) {
      dbColleges.sort((a, b) => {
        const orderA = typeof a.order === 'number' ? a.order : 999999;
        const orderB = typeof b.order === 'number' ? b.order : 999999;
        if (orderA !== orderB) return orderA - orderB;
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });
      initialColleges = dbColleges.map((c) => ({
        ...c,
        _id: c._id.toString(),
        id: c.id || c._id.toString(),
      }));
    }
  } catch (err) {
    console.error("Error loading colleges in Server Component:", err);
  }

  const itemListSchema = getItemListSchema(
    "Top Colleges and Universities in India",
    initialColleges.slice(0, 20).map((c) => ({
      name: c.name,
      url: `/colleges/${c.id}`,
    }))
  );

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Colleges", url: "/colleges" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CollegesClient initialColleges={initialColleges} />
    </>
  );
}
