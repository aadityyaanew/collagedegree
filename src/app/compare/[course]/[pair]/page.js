import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeftRight, CheckCircle2, Building2, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import dbConnect from "@/lib/mongodb";
import College from "@/models/College";
import Course from "@/models/Course";
import { getBreadcrumbSchema, getComparisonSchema } from "@/lib/schema";
import {
  canonicalizePair,
  getSeoOverride,
  buildPageMetadata,
  slugify,
} from "@/lib/seo";
import { formatFees, formatPackage } from "@/lib/formatters";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function normalizeFeesObj(fees) {
  if (!fees) return {};
  if (typeof fees.toJSON === "function") return fees.toJSON();
  if (fees instanceof Map) return Object.fromEntries(fees);
  return typeof fees === "object" ? fees : {};
}

function getCourseFee(college, courseSlug) {
  const fees = normalizeFeesObj(college?.fees);
  const key = slugify(courseSlug).replace(/^online-/, "").replace(/[^a-z0-9]/g, "");
  for (const [k, val] of Object.entries(fees)) {
    const normK = String(k).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normK === key || normK.includes(key) || key.includes(normK)) {
      return Number(val) || 0;
    }
  }
  return 0;
}

async function loadComparison(courseSlug, pairSlug) {
  const parts = String(pairSlug || "").split("-vs-");
  if (parts.length !== 2 || !parts[0] || !parts[1] || parts[0] === parts[1]) {
    return { invalid: true };
  }

  const { first, second, isCanonical } = canonicalizePair(parts[0], parts[1]);
  if (!isCanonical) {
    return { redirectTo: `/compare/${slugify(courseSlug)}/${first}-vs-${second}` };
  }

  await dbConnect();
  const [colleges, course] = await Promise.all([
    College.find({ id: { $in: [first, second] } }).lean(),
    Course.findOne({
      $or: [
        { slug: slugify(courseSlug) },
        { slug: slugify(courseSlug).replace(/^online-/, "") },
      ],
    }).lean(),
  ]);

  const collegeA = colleges.find((c) => slugify(c.id) === first) || null;
  const collegeB = colleges.find((c) => slugify(c.id) === second) || null;

  if (!collegeA || !collegeB) return { notFound: true };

  return {
    collegeA: { ...collegeA, _id: collegeA._id.toString(), fees: normalizeFeesObj(collegeA.fees) },
    collegeB: { ...collegeB, _id: collegeB._id.toString(), fees: normalizeFeesObj(collegeB.fees) },
    course: course ? { ...course, _id: course._id.toString() } : null,
    canonicalPath: `/compare/${slugify(courseSlug)}/${first}-vs-${second}`,
    courseLabel: course?.shortName || course?.name || courseSlug.replace(/-/g, " ").toUpperCase(),
  };
}

export async function generateMetadata({ params }) {
  const { course: courseSlug, pair } = await params;
  const data = await loadComparison(courseSlug, pair);
  if (data.invalid || data.notFound || data.redirectTo) {
    return {
      title: "Comparison Not Found",
      robots: { index: false, follow: true },
    };
  }

  const { collegeA, collegeB, canonicalPath, courseLabel } = data;
  const override = await getSeoOverride(canonicalPath);
  const feeA = getCourseFee(collegeA, courseSlug);
  const feeB = getCourseFee(collegeB, courseSlug);
  const isComplete = Boolean(collegeA.name && collegeB.name && (feeA > 0 || feeB > 0));

  const metadata = buildPageMetadata({
    path: canonicalPath,
    defaultTitle: `${collegeA.shortName || collegeA.name} vs ${collegeB.shortName || collegeB.name} for ${courseLabel} — Fees, Approvals & Comparison`,
    defaultDescription: `Side-by-side comparison of ${collegeA.name} and ${collegeB.name} for ${courseLabel}. Compare fees, approvals, NAAC grades, duration, eligibility, and verified details.`,
    defaultKeywords: [
      `${collegeA.shortName} vs ${collegeB.shortName}`,
      `${collegeA.name} vs ${collegeB.name}`,
      `${courseLabel} comparison`,
      "compare online universities India",
    ],
    defaultImage: "/heroimg.jpeg",
    override,
  });

  if (!override && !isComplete) {
    metadata.robots = { index: false, follow: true };
  }

  return metadata;
}

export default async function ComparisonPairPage({ params }) {
  const { course: courseSlug, pair } = await params;
  const data = await loadComparison(courseSlug, pair);

  if (data.redirectTo) {
    permanentRedirect(data.redirectTo);
  }
  if (data.invalid || data.notFound) {
    notFound();
  }

  const { collegeA, collegeB, course, canonicalPath, courseLabel } = data;
  const feeA = getCourseFee(collegeA, courseSlug);
  const feeB = getCourseFee(collegeB, courseSlug);

  const pageTitle = `${collegeA.shortName || collegeA.name} vs ${collegeB.shortName || collegeB.name} — ${courseLabel}`;
  const comparisonSchema = getComparisonSchema({
    title: pageTitle,
    description: `Side-by-side comparison of ${collegeA.name} and ${collegeB.name} for ${courseLabel}.`,
    url: canonicalPath,
    collegeA,
    collegeB,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Compare", url: "/compare" },
    { name: pageTitle, url: canonicalPath },
  ]);

  const rows = [
    { label: "University Name", a: collegeA.name, b: collegeB.name },
    {
      label: "Location",
      a: `${collegeA.location?.city || "—"}, ${collegeA.location?.state || "India"}`,
      b: `${collegeB.location?.city || "—"}, ${collegeB.location?.state || "India"}`,
    },
    { label: "University Type", a: collegeA.type || "Not verified", b: collegeB.type || "Not verified" },
    {
      label: "Established",
      a: collegeA.established ? String(collegeA.established) : "Not verified",
      b: collegeB.established ? String(collegeB.established) : "Not verified",
    },
    {
      label: `${courseLabel} Fees`,
      a: feeA > 0 ? formatFees(feeA) : "Not verified",
      b: feeB > 0 ? formatFees(feeB) : "Not verified",
    },
    {
      label: "NAAC Grade",
      a: collegeA.naacGrade || "Not verified",
      b: collegeB.naacGrade || "Not verified",
    },
    {
      label: "NIRF Ranking",
      a: collegeA.nirfRanking ? `#${collegeA.nirfRanking}` : "Not verified",
      b: collegeB.nirfRanking ? `#${collegeB.nirfRanking}` : "Not verified",
    },
    {
      label: "Average Package",
      a: collegeA.avgPackage ? formatPackage(collegeA.avgPackage) : "Not verified",
      b: collegeB.avgPackage ? formatPackage(collegeB.avgPackage) : "Not verified",
    },
    {
      label: "Highest Package",
      a: collegeA.highestPackage ? formatPackage(collegeA.highestPackage) : "Not verified",
      b: collegeB.highestPackage ? formatPackage(collegeB.highestPackage) : "Not verified",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main className="flex-1 bg-slate-50 py-8 sm:py-12">
        <div className="container-main max-w-5xl space-y-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <Link href="/" className="hover:text-crimson">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/compare" className="hover:text-crimson">Compare</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-navy font-semibold">{pageTitle}</span>
          </nav>

          {/* Header */}
          <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xs space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-crimson text-xs font-bold border border-rose-100">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>{courseLabel} Side-by-Side Comparison</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
              {collegeA.name} vs {collegeB.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Objective comparison of {collegeA.shortName || collegeA.name} and {collegeB.shortName || collegeB.name} for {courseLabel}. Only verified fields stored in our central database are shown; unavailable values are marked as &ldquo;Not verified&rdquo;.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/compare?c1=${collegeA.id}&c2=${collegeB.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson hover:bg-crimson-dark text-white text-xs sm:text-sm font-bold"
              >
                Open Interactive Compare Tool
              </Link>
              <Link
                href="/course-finder"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-navy text-xs sm:text-sm font-semibold"
              >
                Get Free Counselling
              </Link>
            </div>
          </header>

          {/* Comparison Table */}
          <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-500 w-1/3">
                      Criteria
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-navy w-1/3">
                      <Link href={`/colleges/${collegeA.id}`} className="hover:text-crimson inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-crimson" />
                        {collegeA.shortName || collegeA.name}
                      </Link>
                    </th>
                    <th className="py-4 px-5 text-sm font-bold text-navy w-1/3">
                      <Link href={`/colleges/${collegeB.id}`} className="hover:text-crimson inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-crimson" />
                        {collegeB.shortName || collegeB.name}
                      </Link>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {rows.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/60">
                      <td className="py-3.5 px-5 font-semibold text-slate-600">{row.label}</td>
                      <td className="py-3.5 px-5 text-navy font-medium">{row.a}</td>
                      <td className="py-3.5 px-5 text-navy font-medium">{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Courses / Internal Links */}
          <section className="grid sm:grid-cols-2 gap-4">
            {[collegeA, collegeB].map((col) => (
              <div key={col.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h2 className="text-base font-bold text-navy flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {col.shortName || col.name} Highlights
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-4">
                  {col.about || `Explore complete fee details, eligibility, and programmes offered by ${col.name}.`}
                </p>
                <Link
                  href={`/colleges/${col.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-crimson hover:underline"
                >
                  View full {col.shortName || col.name} profile
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </section>

          {course && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">Related Programme Guide</p>
                <p className="text-sm font-bold text-navy">{course.name}</p>
              </div>
              <Link
                href={`/courses/${course.slug}`}
                className="px-4 py-2 rounded-xl border border-crimson/25 text-crimson hover:bg-rose-50 text-xs font-bold"
              >
                Explore {course.shortName || course.name}
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
