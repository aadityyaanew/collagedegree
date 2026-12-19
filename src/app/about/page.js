import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  CheckCircle2,
  Target,
  Award,
  Users,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Compass,
  Scale,
  GraduationCap,
} from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/schema";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com";

export const metadata = {
  title: "About Us — Empowering Students to Choose the Right Degree",
  description:
    "Learn about Compare Degree, India's trusted platform for discovering, comparing, and enrolling in accredited colleges and online universities with unbiased data and free counselling.",
  keywords: [
    "about compare degree",
    "higher education comparison India",
    "online university admissions",
    "unbiased college data",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Compare Degree — Smart Decisions, Brighter Futures",
    description:
      "Learn about our mission to simplify higher education decisions through verified data and free personalized counselling.",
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
    description:
      "Our mission to empower students with verified college comparisons.",
    images: ["/heroimg.jpeg"],
  },
};

const stats = [
  { value: "100+", label: "UGC-Approved Universities" },
  { value: "50,000+", label: "Students Guided" },
  { value: "100%", label: "Unbiased & Free Platform" },
  { value: "4.9/5", label: "Student Satisfaction" },
];

const values = [
  {
    icon: Target,
    title: "Unbiased Data",
    description:
      "Transparent fees, placements, and syllabus details verified directly from university sources.",
  },
  {
    icon: Users,
    title: "Expert Advice",
    description:
      "Free one-on-one counselling from experienced education advisors—no pushy sales.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Approvals",
    description:
      "We only list programs recognized by UGC-DEB, NAAC, and AICTE so your degree holds real value.",
  },
  {
    icon: HeartHandshake,
    title: "Student First",
    description:
      "Zero hidden charges. Our comparison tools and guidance remain completely free for learners.",
  },
];

const journey = [
  {
    step: "01",
    icon: Compass,
    title: "Discover",
    description:
      "Browse accredited online UG, PG, and executive programs tailored to your career goals.",
  },
  {
    step: "02",
    icon: Scale,
    title: "Compare",
    description:
      "Evaluate universities side by side on total fees, EMI options, rankings, and placement support.",
  },
  {
    step: "03",
    icon: GraduationCap,
    title: "Enroll with Confidence",
    description:
      "Get free counsellor guidance through eligibility checks, documentation, and admission.",
  },
];

const highlights = [
  "Comprehensive database of 100+ approved online universities.",
  "Side-by-side fee, EMI, placement, and accreditation comparisons.",
  "Zero hidden fees—our counselling and platform are completely free.",
  "Dedicated post-shortlist support for eligibility and admission.",
  "Verified reviews and outcomes from real working professionals.",
  "Smart filtering by budget, duration, degree level, and specialization.",
];

export default function AboutPage() {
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
      <main className="flex-1 bg-slate-50">
        {/* Hero Section */}
        <section className="bg-navy text-white pt-16 sm:pt-24 pb-24 sm:pb-28">
          <div className="container-main">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide text-slate-200 mb-6">
                <Award className="h-3.5 w-3.5 text-slate-200" />
                About Compare Degree
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-5">
                Empowering Students to Choose the Right Degree
              </h1>
              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
                Compare Degree is India&apos;s trusted platform for discovering,
                comparing, and enrolling in top online universities. We bridge
                the gap between ambition and opportunity with verified data.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/compare"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  Compare Universities
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Stats Bar */}
        <section className="container-main relative z-20 -mt-12 sm:-mt-14 mb-14 sm:mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white rounded-2xl border border-slate-200/90 shadow-md p-6 sm:p-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold text-navy tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission & Core Values */}
        <section className="container-main pb-14 sm:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-2">
                Our Mission
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight mb-4">
                Simplifying higher education decisions for every learner
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
                Navigating higher education can be overwhelming. With hundreds
                of universities offering thousands of online courses, students
                often struggle to find the right fit for their career goals,
                budget, and schedule.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We bring transparent data on fees, placements, and approvals
                together in one place—backed by expert counselling—so every
                student can make a confident, informed choice about their
                future.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-5">
              {values.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200"
                  >
                    <div className="h-11 w-11 rounded-xl bg-crimson-50 text-crimson flex items-center justify-center mb-4 group-hover:bg-crimson group-hover:text-white transition-colors duration-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-navy mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How We Help */}
        <section className="bg-white border-y border-slate-200/80 py-14 sm:py-20">
          <div className="container-main">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-2">
                How We Work
              </p>
              <h2 className="heading-2 mb-3">
                From confusion to admission in three simple steps
              </h2>
              <p className="text-body">
                Our process is built to save you weeks of research and eliminate
                guesswork.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {journey.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative bg-slate-50 rounded-2xl border border-slate-200/80 p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-11 w-11 rounded-xl bg-white border border-slate-200 text-navy flex items-center justify-center shadow-2xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-2xl font-bold text-slate-300">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-navy mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us CTA Card */}
        <section className="container-main py-14 sm:py-20">
          <div className="bg-navy rounded-3xl p-7 sm:p-10 lg:p-14 text-white">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 mb-5">
                  <Award className="h-6 w-6" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                  Why Students Choose Compare Degree
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  Everything you need to shortlist, compare, and apply to the
                  right university—without bias or hidden fees.
                </p>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-navy font-semibold text-sm hover:bg-slate-100 transition-colors"
                >
                  Start Comparing Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {highlights.map((text) => (
                  <div
                    key={text}
                    className="flex gap-3 p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
