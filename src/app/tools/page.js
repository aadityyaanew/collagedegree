import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import College from "@/models/College";
import ToolsClient from "./ToolsClient";
import { getSeoOverride, buildPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com"
).replace(/\/+$/, "");

export async function generateMetadata() {
  const override = await getSeoOverride("/tools");
  return buildPageMetadata({
    path: "/tools",
    defaultTitle:
      "Online Degree Calculators — EMI, CGPA, ROI & Eligibility Planner",
    defaultDescription:
      "Free student calculators and verification guides for Indian online degrees: EMI Calculator, CGPA to Percentage Converter, ROI Calculator, UG/PG Eligibility & University Verification Checker, and Pre-Admission Checklist.",
    defaultKeywords: [
      "online degree EMI calculator",
      "CGPA to percentage converter India",
      "online MBA ROI calculator",
      "UGC DEB university verification",
      "online degree eligibility checker",
      "3 year diploma UG eligibility",
      "pre admission checklist online degree",
    ],
    override,
  });
}

async function getToolsData() {
  try {
    await dbConnect();
    const [coursesRaw, collegesRaw] = await Promise.all([
      Course.find(
        {},
        "slug name shortName level duration semesters avgFees modeOfEducation"
      )
        .sort({ level: 1, name: 1 })
        .lean(),
      College.find(
        {},
        "id name shortName location type established nirfRanking naacGrade coursesOffered order"
      )
        .sort({ order: 1, name: 1 })
        .lean(),
    ]);

    const courses = (coursesRaw || []).map((c) => ({
      id: c.slug,
      slug: c.slug,
      name: c.name,
      shortName: c.shortName || c.name,
      level: c.level || "UG",
      duration: c.duration || "",
      semesters: c.semesters || "",
      avgFees: Number(c.avgFees || 0),
      modeOfEducation: c.modeOfEducation || "Online",
    }));

    const colleges = (collegesRaw || []).map((col) => ({
      id: col.id,
      name: col.name,
      shortName: col.shortName || col.name,
      city: col.location?.city || "",
      state: col.location?.state || "",
      type: col.type || "",
      established: col.established || null,
      nirfRanking: col.nirfRanking || null,
      naacGrade: col.naacGrade || "",
      coursesCount: Array.isArray(col.coursesOffered)
        ? col.coursesOffered.length
        : 0,
    }));

    return { courses, colleges };
  } catch (err) {
    console.error("Failed to load tools data:", err);
    return { courses: [], colleges: [] };
  }
}

const VALID_TABS = new Set(["emi", "cgpa", "roi", "verify", "checklist"]);

export default async function ToolsPage({ searchParams }) {
  const { courses, colleges } = await getToolsData();
  const params = await searchParams;
  const rawTab = String(params?.tab || "emi").toLowerCase();
  const initialTab = VALID_TABS.has(rawTab) ? rawTab : "emi";

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Calculators & Planner", url: `${SITE_URL}/tools` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ToolsClient
        courses={courses}
        colleges={colleges}
        initialTab={initialTab}
      />
    </>
  );
}
