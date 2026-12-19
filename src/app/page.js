import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  HeroSection,
  TrustedUniversitiesSection,
  FeaturesSection,
  ExploreCoursesSection,
  HowItWorksSection,
  TestimonialsSection,
  FaqSection,
  ContactSection,
  DegreeComparisonSection,
} from "@/components/home";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function HomePage() {
  let courses = [];
  try {
    const conn = await dbConnect();
    if (conn) {
      // Fetch courses and serialize them for the client component
      const dbCourses = await Course.find({}).lean();
      courses = dbCourses.map(c => ({
        ...c,
        _id: c._id.toString(),
        id: c.slug, // mapping for the frontend to use
      }));
    }
  } catch (error) {
    console.error("Failed to fetch courses on HomePage:", error);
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
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
