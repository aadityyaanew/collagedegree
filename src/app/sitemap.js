import dbConnect from "@/lib/mongodb";
import College from "@/models/College";
import Course from "@/models/Course";
import Blog from "@/models/Blog";
import SeoMeta from "@/models/SeoMeta";

export const dynamic = "force-dynamic";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://comparedegree.com"
).replace(/\/+$/, "");

export default async function sitemap() {
  const currentDate = new Date().toISOString();

  const staticPaths = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/blog", changeFrequency: "daily", priority: 0.9 },
    { path: "/colleges", changeFrequency: "daily", priority: 0.9 },
    { path: "/courses", changeFrequency: "daily", priority: 0.9 },
    { path: "/compare", changeFrequency: "weekly", priority: 0.85 },
    { path: "/tools", changeFrequency: "weekly", priority: 0.85 },
    { path: "/course-finder", changeFrequency: "weekly", priority: 0.85 },
    { path: "/scholarships", changeFrequency: "weekly", priority: 0.75 },
    { path: "/career-studio", changeFrequency: "weekly", priority: 0.85 },
    { path: "/partner-with-us", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.3 },
  ];

  const excludedPaths = new Set();
  const routes = [];

  try {
    await dbConnect();

    // Respect Admin SEO CMS exclusions (noindex or includeInSitemap === false)
    const seoOverrides = await SeoMeta.find(
      { $or: [{ robotsIndex: false }, { includeInSitemap: false }] },
      "path"
    ).lean();
    for (const o of seoOverrides || []) {
      if (o.path) excludedPaths.add(String(o.path).toLowerCase());
    }

    for (const s of staticPaths) {
      const normPath = s.path || "/";
      if (excludedPaths.has(normPath)) continue;
      routes.push({
        url: `${SITE_URL}${s.path}`,
        lastModified: currentDate,
        changeFrequency: s.changeFrequency,
        priority: s.priority,
      });
    }

    const [colleges, courses, blogs, compareOverrides] = await Promise.all([
      College.find({}, "id updatedAt createdAt").lean(),
      Course.find({}, "slug updatedAt createdAt").lean(),
      Blog.find(
        { status: "published" },
        "slug updatedAt publishedAt createdAt"
      ).lean(),
      SeoMeta.find(
        { pageType: "compare", robotsIndex: { $ne: false }, includeInSitemap: { $ne: false } },
        "path updatedAt"
      ).lean(),
    ]);

    for (const c of colleges || []) {
      if (!c.id) continue;
      const p = `/colleges/${c.id}`.toLowerCase();
      if (excludedPaths.has(p)) continue;
      routes.push({
        url: `${SITE_URL}/colleges/${c.id}`,
        lastModified: c.updatedAt
          ? new Date(c.updatedAt).toISOString()
          : currentDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const c of courses || []) {
      if (!c.slug) continue;
      const p = `/courses/${c.slug}`.toLowerCase();
      if (excludedPaths.has(p)) continue;
      routes.push({
        url: `${SITE_URL}/courses/${c.slug}`,
        lastModified: c.updatedAt
          ? new Date(c.updatedAt).toISOString()
          : currentDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const b of blogs || []) {
      if (!b.slug) continue;
      const p = `/blog/${b.slug}`.toLowerCase();
      if (excludedPaths.has(p)) continue;
      routes.push({
        url: `${SITE_URL}/blog/${b.slug}`,
        lastModified: b.updatedAt
          ? new Date(b.updatedAt).toISOString()
          : b.publishedAt
          ? new Date(b.publishedAt).toISOString()
          : currentDate,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    // Include Admin-curated canonical comparison pages
    for (const cmp of compareOverrides || []) {
      if (!cmp.path || !cmp.path.startsWith("/compare/")) continue;
      routes.push({
        url: `${SITE_URL}${cmp.path}`,
        lastModified: cmp.updatedAt
          ? new Date(cmp.updatedAt).toISOString()
          : currentDate,
        changeFrequency: "weekly",
        priority: 0.75,
      });
    }
  } catch (error) {
    console.error("Error generating dynamic sitemap from MongoDB:", error);
    // Fallback to static routes if DB is temporarily unreachable
    return staticPaths.map((s) => ({
      url: `${SITE_URL}${s.path}`,
      lastModified: currentDate,
      changeFrequency: s.changeFrequency,
      priority: s.priority,
    }));
  }

  return routes;
}
