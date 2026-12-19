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
  CareerStudioSection,
} from "@/components/home";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import ExecutiveProgram from "@/models/ExecutiveProgram";
import Mentor from "@/models/Mentor";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        <TrustedUniversitiesSection />
        <FeaturesSection />
        <ExploreCoursesSection courseList={courses} />
        <DegreeComparisonSection />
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
