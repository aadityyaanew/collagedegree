"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Compass,
  Scale,
  BookOpen,
  FileText,
  Users,
  Sparkles,
  Target,
  Eye,
  ShieldCheck,
  Search,
  Lightbulb,
  HeartHandshake,
  CheckCircle2,
  Award,
  Gift,
  Wallet,
} from "lucide-react";

const DEFAULT_UNIVERSITIES = [
  { name: "University of Delhi" },
  { name: "Amity University" },
  { name: "Manipal Academy of Higher Education" },
  { name: "Chandigarh University" },
  { name: "Lovely Professional University" },
  { name: "Christ University" },
  { name: "Symbiosis International University" },
  { name: "Shiv Nadar University" },
  { name: "SRM Institute of Science and Technology" },
  { name: "Bennett University" },
];

const DIFFERENCE_CARDS = [
  {
    icon: Compass,
    title: "University Discovery",
    desc: "Explore reputed universities and educational institutions tailored to your goals.",
  },
  {
    icon: Scale,
    title: "Degree Comparison",
    desc: "Compare different degree programs and academic options side by side.",
  },
  {
    icon: BookOpen,
    title: "Course Exploration",
    desc: "Discover programs aligned with your interests, background, and career ambitions.",
  },
  {
    icon: FileText,
    title: "Clear Information",
    desc: "Understand important university details, fee structures, and course highlights.",
  },
  {
    icon: Users,
    title: "Student-Focused",
    desc: "Make educational exploration simpler, clearer, and more convenient for families.",
  },
  {
    icon: Sparkles,
    title: "Better Decisions",
    desc: "Compare your options thoughtfully before choosing your next academic step.",
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust",
    desc: "We value credible and transparent educational information.",
  },
  {
    icon: Search,
    title: "Transparency",
    desc: "We believe students should understand their available options.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We continuously aim to improve the education discovery experience.",
  },
  {
    icon: HeartHandshake,
    title: "Students First",
    desc: "We put student needs and informed decisions at the centre of our approach.",
  },
];

export default function AboutClient({ universities = [] }) {
  const displayUniversities =
    universities.length >= 5 ? universities.slice(0, 10) : DEFAULT_UNIVERSITIES;

  const scrollToStory = () => {
    const el = document.getElementById("our-story");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="flex-1 bg-white text-navy">
      {/* 1. HERO SECTION — Clean Editorial, Brand Palette */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-4">
                About Compare Degree
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-navy mb-5">
                Your Future. Your Choice.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                We make discovering, comparing, and choosing the right
                university and degree easier. Explore educational opportunities,
                understand your options, and make informed decisions with
                Compare Degree.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/colleges"
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm sm:text-base transition-colors"
                >
                  Explore Universities
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={scrollToStory}
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-navy font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  Discover More
                </button>
              </div>
            </div>

            {/* Right Framed Photo */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 aspect-[16/10] bg-white shadow-sm">
                <Image
                  src="/aboutimg.jpeg"
                  alt="Compare Degree Mentor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Your Education Journey Starts Here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIVERSITY NETWORK */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
                Explore Institutions. Discover Opportunities.
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy mb-3">
                Trusted Universities
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Discover educational opportunities from reputed universities and
                institutions. Compare academic programs, explore university
                profiles, and find options that match your aspirations.
              </p>
            </div>
            <Link
              href="/colleges"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson hover:text-crimson-dark transition-colors shrink-0"
            >
              Explore Universities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {displayUniversities.map((univ, idx) => {
              const cardContent = (
                <div className="h-24 bg-white rounded-xl border border-slate-200 hover:border-crimson/40 transition-colors flex flex-col items-center justify-center p-4 text-center">
                  {univ.logo ? (
                    <img
                      src={univ.logo}
                      alt={univ.name}
                      loading="lazy"
                      className="max-h-12 w-auto max-w-[85%] object-contain"
                    />
                  ) : (
                    <>
                      <Building2 className="h-4 w-4 text-crimson mb-1.5" />
                      <span className="text-xs font-semibold text-navy leading-snug line-clamp-2">
                        {univ.name}
                      </span>
                    </>
                  )}
                </div>
              );

              return univ.id ? (
                <Link key={univ.id || idx} href={`/colleges/${univ.id}`}>
                  {cardContent}
                </Link>
              ) : (
                <div key={univ.name || idx}>{cardContent}</div>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 mt-6">
            Institutions shown include universities listed for educational
            comparison and information purposes. Listing does not imply an
            official partnership or endorsement unless explicitly verified.
          </p>
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section id="our-story" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 aspect-[4/3] bg-white shadow-sm">
                <Image
                  src="/ourstoryimg.jpeg"
                  alt="Our Story — Compare Degree"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
                Making Education Decisions Easier
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy mb-5">
                Our Story
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                <p>
                  Compare Degree was created with a simple vision: making higher
                  education decisions easier, clearer, and more accessible.
                </p>
                <p>
                  We understand that choosing a university or degree is an
                  important milestone. Our platform brings university
                  information, degree programs, and comparison opportunities
                  together to help students and parents explore their options
                  with confidence.
                </p>
                <p className="font-medium text-navy">
                  We believe that the right information can lead to better
                  decisions and brighter futures.
                </p>
              </div>

              <ul className="space-y-2.5">
                {[
                  "Clarity across reputed universities and degree programs",
                  "Structured side-by-side comparison built for students",
                  "Accessible information for students and parents alike",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-crimson shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-navy">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR MISSION & VISION */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container-main">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy">
              Our Purpose
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Mission Card */}
            <div className="rounded-2xl bg-[#441014] text-white p-8 sm:p-10">
              <div className="h-11 w-11 rounded-xl bg-white/10 flex items-center justify-center text-white mb-5">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed">
                To simplify university and degree discovery by providing
                accessible information, useful comparisons, and resources that
                help students make informed educational decisions.
              </p>
            </div>

            {/* Vision Card */}
            <div className="rounded-2xl bg-crimson-50 text-navy border border-crimson/15 p-8 sm:p-10">
              <div className="h-11 w-11 rounded-xl bg-white border border-crimson/15 flex items-center justify-center text-crimson mb-5">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                To build a trusted education discovery platform where every
                student can explore opportunities, compare academic options, and
                confidently shape their future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY COMPARE DEGREE */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container-main">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
              Everything you need to make a smarter choice
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy">
              The Difference
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-crimson/30 transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-crimson-50 text-crimson flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHOLARSHIPS & FINANCIAL ASSISTANCE USP SECTION */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container-main">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
                Making Degrees Affordable
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy mb-3">
                Scholarships &amp; Financial Assistance
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Beyond comparing universities, Compare Degree helps make UG and
                PG online degrees more affordable with up to ₹50,000 in
                scholarship and need-based support across 6 dedicated categories.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/scholarships"
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors"
              >
                Explore Scholarships
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/scholarships#eligibility-checker"
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-navy font-semibold text-sm transition-colors"
              >
                Check Eligibility
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 text-crimson flex items-center justify-center mb-4">
                <Award className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-1">
                Up to ₹50,000 Support
              </p>
              <h3 className="text-lg font-bold text-navy mb-2">
                6 Scholarship Categories
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Merit (up to 10%), Defence (up to 20%), Differently-Abled (up to
                20%), Sports (up to 20%), Single Girl Child (up to 10%), and
                Single Mother Family (up to 10%).
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 text-crimson flex items-center justify-center mb-4">
                <Gift className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-1">
                Separate Reward Program
              </p>
              <h3 className="text-lg font-bold text-navy mb-2">
                Refer &amp; Earn ₹7,000
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Earn a flat ₹7,000 reward for every successful and verified UG
                or PG admission referred to Compare Degree, separate from
                tuition scholarships.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="h-10 w-10 rounded-lg bg-white border border-slate-200 text-crimson flex items-center justify-center mb-4">
                <Wallet className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-crimson mb-1">
                Eligible Full-Course EMI
              </p>
              <h3 className="text-lg font-bold text-navy mb-2">
                First EMI Cashback Offer
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Eligible students enrolling in qualifying full-course EMI plans
                may receive cashback equivalent to their first EMI directly into
                their bank account.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            *All scholarships, need-based assistance (up to ₹50,000 maximum),
            referral rewards, and EMI cashback offers are subject to eligibility
            verification and applicable program terms.
          </p>
        </div>
      </section>

      {/* 6. OUR VALUES */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container-main">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy">
              What Drives Us
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-6"
                >
                  <Icon className="h-5 w-5 text-crimson mb-4" />
                  <h3 className="text-lg font-bold text-navy mb-1.5">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR COMMITMENT */}
      <section className="py-16 sm:py-20 bg-crimson-50 border-b border-crimson/15">
        <div className="container-main">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
                Students First
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy mb-4">
                Your Dreams Deserve Better Choices.
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
                Every educational journey is different. At Compare Degree, we
                aim to make the process of exploring universities and degree
                programs simpler, more transparent, and more convenient.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                We want students to have the information they need to take
                confident steps towards their academic and professional goals.
              </p>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors"
              >
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-crimson/15 aspect-[4/3] bg-white">
                <Image
                  src="/campus-placeholder.jpg"
                  alt="Students on campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-main text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-crimson mb-2">
            Your Future Starts Here
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy mb-4">
            Choose Smarter.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
            Explore universities, compare degree programs, and discover the
            opportunities waiting for you.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              href="/colleges"
              className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl bg-crimson hover:bg-crimson-dark text-white font-semibold text-sm transition-colors"
            >
              Explore Universities
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm transition-colors"
            >
              Compare Degrees
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-navy font-semibold text-sm transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
