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
} from "@/components/home";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import ExecutiveProgram from "@/models/ExecutiveProgram";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  let courses = [];
  let executivePrograms = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      // Fetch courses and executive programs in parallel
      const [dbCourses, dbExec] = await Promise.all([
        Course.find({}).lean(),
        ExecutiveProgram.find({}).sort({ order: 1, createdAt: -1 }).lean(),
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
    }
  } catch (error) {
    console.error("Failed to fetch homepage data:", error);
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        <TrustedUniversitiesSection />
        <FeaturesSection />
        <ExploreCoursesSection courseList={courses} />
        <DegreeComparisonSection />
        <HowItWorksSection />
        <HiringPartnersSection />
        <ExecutiveProgramsSection initialPrograms={executivePrograms} />
        <MentorsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
