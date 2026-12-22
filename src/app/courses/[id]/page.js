import { notFound, permanentRedirect } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import College from "@/models/College";
import CourseDetailClient from "./CourseDetailClient";
import { getCourseSchema, getBreadcrumbSchema } from "@/lib/schema";
import { getSeoOverride, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com";

const SLUG_ALIASES = {
  "online-mba": "mba",
  "online-bba": "bba",
  "online-bca": "bachelor-of-computer-applications",
  bca: "bachelor-of-computer-applications",
  "online-mca": "master-of-computer-applications",
  mca: "master-of-computer-applications",
  "online-bcom": "bachelor-of-commerce",
  bcom: "bachelor-of-commerce",
  "online-mcom": "master-of-commerce",
  mcom: "master-of-commerce",
  "online-ba": "bachelor-of-arts",
  ba: "bachelor-of-arts",
  "online-ma": "master-of-arts",
  ma: "master-of-arts",
  "online-emba": "executive-mba",
  emba: "executive-mba",
  "online-msc-data-science": "msc-data-science",
  "online-msc-mathematics": "msc-mathematics",
  "online-ma-jmc": "master-of-arts-in-journalism-mass-communication",
  "ma-jmc": "master-of-arts-in-journalism-mass-communication",
};

async function getCourseData(slug) {
  if (!slug) return null;
  const normalized = String(slug).toLowerCase().trim();
  const resolvedSlug = SLUG_ALIASES[normalized] || normalized;
  try {
    await dbConnect();
    const course = await Course.findOne({
      $or: [
        { slug: slug },
        { slug: normalized },
        { slug: resolvedSlug },
      ],
    }).lean();

    if (!course) return null;

    // Fetch all colleges to match top colleges
    const colleges = await College.find({}).sort({ order: 1, createdAt: -1 }).lean();
    colleges.sort((a, b) => {
      const orderA = typeof a.order === 'number' ? a.order : 999999;
      const orderB = typeof b.order === 'number' ? b.order : 999999;
      if (orderA !== orderB) return orderA - orderB;
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
    const formattedColleges = colleges.map((c) => ({
      ...c,
      _id: c._id.toString(),
      id: c.id || c._id.toString(),
    }));

    return {
      course: {
        ...course,
        _id: course._id.toString(),
        id: course.slug,
      },
      colleges: formattedColleges,
    };
  } catch (error) {
    console.error("Error fetching course for SEO / page:", error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getCourseData(id);

  if (!data || !data.course) {
    return {
      title: "Course Not Found",
      description: "The requested degree course details could not be found.",
    };
  }

  const { course } = data;
  const canonicalUrl = `/courses/${course.slug || id}`;
  const override = await getSeoOverride(canonicalUrl);
  const modeOfEducation = course.modeOfEducation || "Online";
  const defaultTitle = `${course.name} (${course.shortName || course.name}) — Duration, Fees, Eligibility & Universities`;
  const specs = course.specializations?.length
    ? `Specializations: ${course.specializations.slice(0, 3).join(", ")}. `
    : "";
  const fees = course.avgFees
    ? `Avg fees ${(course.avgFees / 100000).toFixed(1)} Lakhs. `
    : "";
  const defaultDescription = `${course.name} (${course.level} Degree, Mode: ${modeOfEducation}): ${specs}${fees}Explore eligibility, syllabus, career pathways, and universities offering ${course.shortName || course.name} in India.`;

  return buildPageMetadata({
    path: canonicalUrl,
    defaultTitle,
    defaultDescription,
    defaultKeywords: [
      course.name,
      course.shortName,
      `${course.name} eligibility`,
      `${course.name} fees in India`,
      `${course.name} universities`,
      `${course.name} syllabus`,
      `${course.level} courses in India`,
      ...(course.careers || []),
      ...(course.specializations || []),
    ],
    defaultImage: course.image || "/courses/course-cse.jpg",
    override,
  });
}

export default async function CourseDetailPage({ params }) {
  const { id } = await params;
  const data = await getCourseData(id);

  if (!data || !data.course) {
    notFound();
  }

  if (data.course.slug && String(id).toLowerCase() !== data.course.slug.toLowerCase()) {
    permanentRedirect(`/courses/${data.course.slug}`);
  }

  const { course, colleges } = data;
  const courseSchema = getCourseSchema(course);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
    { name: course.shortName || course.name, url: `/courses/${course.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CourseDetailClient initialCourse={course} initialColleges={colleges} />
    </>
  );
}
