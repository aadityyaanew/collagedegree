import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  HeroSection,
  TrustedUniversitiesSection,
  FeaturesSection,
  ExploreCoursesSection,
  HowItWorksSection,
  HiringPartnersSection,
  ExecutiveProgramsSection,
  MentorsSection,
  TestimonialsSection,
  FaqSection,
  ContactSection,
  DegreeComparisonSection,
  SmartHubSection,
  CareerStudioSection,
} from "@/components/home";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import ExecutiveProgram from "@/models/ExecutiveProgram";
import Mentor from "@/models/Mentor";
import { getSeoOverride, buildPageMetadata } from "@/lib/seo";
import { getFaqSchema } from "@/lib/schema";
import { HOME_FAQS } from "@/components/home/FaqSection";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata() {
  const override = await getSeoOverride("/");
  const base = buildPageMetadata({
    path: "/",
    defaultTitle: "Compare Degree — Compare Online Universities & Fees in India",
    defaultDescription:
      "Compare Degree helps you compare UGC-DEB approved online universities in India side by side. Check MBA, BBA, BCA, MCA fees, eligibility, placements & approvals.",
    defaultKeywords: [
      "compare degree",
      "comparedegree",
      "compare degree online",
      "compare degree India",
      "compare online universities in India",
      "online degree comparison India",
      "online MBA India fees",
      "UGC-DEB approved online universities",
      "compare online BBA BCA MCA",
      "distance vs online degree",
    ],
    defaultImage: "/heroimg.jpeg",
    override,
  });

  return {
    ...base,
    title: {
      absolute: override?.seoTitle
        ? base.title
        : "Compare Degree — Compare Online Universities & Fees in India",
    },
  };
}

export default async function HomePage() {
  let courses = [];
  let executivePrograms = [];
  let mentors = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      // Fetch courses, executive programs, and mentors in parallel
      const [dbCourses, dbExec, dbMentors] = await Promise.all([
        Course.find({}).lean(),
        ExecutiveProgram.find({}).sort({ order: 1, createdAt: -1 }).lean(),
        Mentor.find({}).sort({ order: 1, createdAt: -1 }).lean(),
      ]);
      courses = dbCourses.map(c => ({
        ...c,
        _id: c._id.toString(),
        id: c.slug, // mapping for the frontend to use
      }));
      executivePrograms = dbExec.map(p => ({
        ...p,
        _id: p._id.toString(),
      }));
      mentors = dbMentors.map(m => ({
        ...m,
        _id: m._id.toString(),
      }));
    }
  } catch (error) {
    console.error("Failed to fetch homepage data:", error);
  }

  const faqSchema = getFaqSchema(HOME_FAQS);

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        <TrustedUniversitiesSection />
        <FeaturesSection />
        <ExploreCoursesSection courseList={courses} />
        <DegreeComparisonSection />
        <SmartHubSection />
        <CareerStudioSection />
        <HowItWorksSection />
        <HiringPartnersSection />
        <ExecutiveProgramsSection initialPrograms={executivePrograms} />
        <MentorsSection initialMentors={mentors} />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
