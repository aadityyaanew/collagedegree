import fs from "fs";
import path from "path";
import mongoose from "mongoose";

// Load .env.local
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

const LOGOS_DIR = path.resolve(process.cwd(), "public/universities/logos");
const BANNERS_DIR = path.resolve(process.cwd(), "public/universities/banners");
fs.mkdirSync(LOGOS_DIR, { recursive: true });
fs.mkdirSync(BANNERS_DIR, { recursive: true });

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[`'’]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

function titleCase(str) {
  const small = new Set(["of", "and", "for", "the", "in", "to", "at", "by"]);
  if (str !== str.toUpperCase()) return str.trim().replace(/\s+/g, " ");
  return str
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .split(" ")
    .map((w, idx) => {
      if (idx > 0 && small.has(w)) return w;
      if (["iiit", "iift", "srm", "vit", "bits", "teri", "rnb", "bml", "jss", "svkm", "gls", "gla", "vistas", "mba", "mca", "bba", "bca", "mcom", "bcom", "ba", "ma"].includes(w)) {
        return w.toUpperCase();
      }
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

function getInitials(name) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-zA-Z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && !["of", "and", "the", "for", "in", "to", "deemed", "be", "university", "institute", "academy", "foundation", "higher", "education", "research", "science", "technology", "management", "studies"].includes(w.toLowerCase()));
  const pool = words.length > 0 ? words : name.split(/\s+/).filter(Boolean);
  if (pool.length === 1) return pool[0].slice(0, 2).toUpperCase();
  return (pool[0][0] + pool[1][0] + (pool[2]?.[0] || "")).toUpperCase().slice(0, 3);
}

function escXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Curated heritage academic palettes (deterministic per university slug)
const PALETTES = [
  ["#2B070B", "#6B1D2A", "#EAB308"], // Crimson & Gold
  ["#0F172A", "#1E3A8A", "#F59E0B"], // Oxford Navy & Amber
  ["#142921", "#1E5641", "#D4AF37"], // Heritage Forest & Gold
  ["#2E1039", "#5B2168", "#F4C430"], // Royal Plum & Gold
  ["#1B2432", "#334155", "#C2410C"], // Slate & Terracotta
  ["#1F1326", "#4A0D16", "#F8FAFC"], // Burgundy & Ivory
  ["#0D2436", "#164E63", "#E2B857"], // Deep Teal & Brass
  ["#2D160B", "#6D3418", "#F5C451"], // Warm Bronze & Gold
];

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

function generateLogoSvg(name, slug) {
  const [dark, mid, accent] = PALETTES[hashString(slug) % PALETTES.length];
  const initials = getInitials(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" role="img" aria-label="${escXml(name)} Emblem">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${dark}"/>
      <stop offset="100%" stop-color="${mid}"/>
    </linearGradient>
  </defs>
  <rect width="160" height="160" rx="32" fill="url(#bg)"/>
  <circle cx="80" cy="80" r="62" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
  <circle cx="80" cy="80" r="54" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1"/>
  <path d="M80 28L90 36H70L80 28Z" fill="${accent}" fill-opacity="0.85"/>
  <text x="80" y="92" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="${initials.length === 3 ? "38" : "44"}" font-weight="800" letter-spacing="1.5" fill="#FFFFFF">${escXml(initials)}</text>
  <rect x="46" y="106" width="68" height="3" rx="1.5" fill="${accent}" fill-opacity="0.85"/>
</svg>`;
  fs.writeFileSync(path.join(LOGOS_DIR, `${slug}.svg`), svg, "utf8");
  return `/universities/logos/${slug}.svg`;
}

function generateBannerSvg(name, type, state, slug) {
  const [dark, mid, accent] = PALETTES[hashString(slug) % PALETTES.length];
  const displayName = name.length > 52 ? `${name.slice(0, 49)}…` : name;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" role="img" aria-label="${escXml(name)} Campus Banner">
  <defs>
    <linearGradient id="bn" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${dark}"/>
      <stop offset="55%" stop-color="${mid}"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#FFFFFF" fill-opacity="0.12"/>
    </pattern>
  </defs>
  <rect width="1200" height="420" fill="url(#bn)"/>
  <rect width="1200" height="420" fill="url(#grid)"/>
  <!-- Architectural silhouette -->
  <g fill="#FFFFFF" fill-opacity="0.06">
    <rect x="810" y="140" width="320" height="280" rx="4"/>
    <polygon points="970,70 790,145 1150,145"/>
    <rect x="845" y="175" width="24" height="245"/>
    <rect x="900" y="175" width="24" height="245"/>
    <rect x="955" y="175" width="24" height="245"/>
    <rect x="1010" y="175" width="24" height="245"/>
    <rect x="1065" y="175" width="24" height="245"/>
  </g>
  <circle cx="1040" cy="80" r="170" fill="${accent}" fill-opacity="0.12"/>
  <text x="64" y="140" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2.4" fill="${accent}">${escXml((type || "ONLINE UNIVERSITY").toUpperCase())}</text>
  <text x="64" y="210" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="42" font-weight="800" fill="#FFFFFF">${escXml(displayName)}</text>
  <text x="64" y="262" font-family="system-ui, -apple-system, Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#F8FAFC" fill-opacity="0.82">${escXml(state)}, India · UGC-DEB Online (OL) Programmes</text>
  <rect x="64" y="295" width="96" height="4" rx="2" fill="${accent}"/>
</svg>`;
  fs.writeFileSync(path.join(BANNERS_DIR, `${slug}.svg`), svg, "utf8");
  return `/universities/banners/${slug}.svg`;
}

function mapCourseSlug(rawCourse) {
  const c = String(rawCourse || "").toUpperCase();
  if (c.includes("JOURNALISM") || c.includes("MASS COMMUNICATION") || c.includes("MEDIA AND COMMUNICATION")) {
    return c.includes("BACHELOR") ? "bachelor-of-arts" : "master-of-arts-in-journalism-mass-communication";
  }
  if (c.includes("DATA SCIENCE") || c.includes("DATA ANALYTICS") || c.includes("BUSINESS ANALYTICS") || c.includes("ARTIFICIAL INTELLIGENCE") || c.includes("BIG DATA")) {
    if (c.includes("BACHELOR OF COMPUTER")) return "bachelor-of-computer-applications";
    if (c.includes("MASTER OF COMPUTER")) return "master-of-computer-applications";
    if (c.includes("MASTER OF BUSINESS")) return "mba";
    if (c.includes("MASTER OF SCIENCE")) return "msc-data-science";
    if (c.includes("POST GRADUATE DIPLOMA")) return "msc-data-science";
  }
  if (c.includes("MATHEMATICS") || c.includes("APPLIED STATISTICS") || c.includes("STATISTICS")) {
    return "msc-mathematics";
  }
  if (c.includes("MASTER OF BUSINESS ADMINISTRATION") && c.includes("EXECUTIVE")) return "executive-mba";
  if (c.includes("MASTER OF BUSINESS ADMINISTRATION") || c.includes("POST GRADUATE DIPLOMA (MANAGEMENT)")) return "mba";
  if (c.includes("BACHELOR OF BUSINESS ADMINISTRATION")) return "bba";
  if (c.includes("MASTER OF COMPUTER APPLICATION") || c.includes("MASTER OF SCIENCE (COMPUTER APPLICATIONS)")) return "master-of-computer-applications";
  if (c.includes("BACHELOR OF COMPUTER APPLICATION")) return "bachelor-of-computer-applications";
  if (c.includes("MASTER OF COMMERCE")) return "master-of-commerce";
  if (c.includes("BACHELOR OF COMMERCE")) return "bachelor-of-commerce";
  if (c.includes("MASTER OF ARTS") || c.includes("MASTERS OF ARTS") || c.includes("ACHARYA") || c.includes("MASTER OF SOCIAL WORK") || c.includes("MASTER OF LIBRARY")) return "master-of-arts";
  if (c.includes("BACHELOR OF ARTS") || c.includes("B.A") || c.includes("SHASTRI") || c.includes("BACHELOR OF LIBRARY") || c.includes("BACHELOR OF SOCIAL WORK")) return "bachelor-of-arts";
  if (c.includes("BACHELOR OF SCIENCE")) return "bachelor-of-computer-applications";
  if (c.includes("MASTER OF SCIENCE")) return "msc-data-science";
  return null;
}

// Explicit existing-university alias skips (already present in MongoDB!)
function isAlreadyExisting(rawName, state, existingCols) {
  const n = rawName.toLowerCase().replace(/[^a-z0-9]/g, "");
  const st = state.toLowerCase().trim();

  // Direct alias overrides matching the 20 existing colleges
  if (n.includes("amityuniversity") && st.includes("uttar pradesh")) return true;
  if (n === "manipaluniversity" && st.includes("rajasthan")) return true;
  if (n.includes("chandigarhuniversity")) return true;
  if (n.includes("allianceuniversity")) return true;
  if (n.includes("paruluniversity")) return true;
  if (n.includes("jaindeemedtobeuniversity") || n === "jainuniversity") return true;
  if (n.includes("shooliniuniversity")) return true;
  if (n.includes("manavrachna")) return true;
  if (n === "dypatil" || n.includes("dypatiluniversitynavimumbai")) return true;
  if (n.includes("vivekanandaglobaluniversity")) return true;
  if (n.includes("glauniversity")) return true;
  if (n.includes("sikkimmanipaluniversity")) return true;
  if (n.includes("uttaranchaluniversity")) return true;
  if (n.includes("arkajainuniversity")) return true;
  if (n.includes("mangalayatanuniversity")) return true;
  if (n.includes("galgotiasuniversity")) return true;
  if (n.includes("ajeenkyadypatil")) return true;

  // Generic match against existing collection names/slugs
  for (const col of existingCols) {
    const en = col.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (en === n) return true;
  }
  return false;
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  const dbCol = mongoose.connection.db.collection("colleges");

  const existingCols = await dbCol.find({}, { projection: { id: 1, name: 1, order: 1 } }).toArray();
  const existingIds = new Set(existingCols.map((c) => c.id));
  let maxOrder = existingCols.reduce((m, c) => (typeof c.order === "number" && c.order > m ? c.order : m), 19);

  const rawText = fs.readFileSync(path.resolve(process.cwd(), "scratch/ugc_raw_list.tsv"), "utf8");
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  // Group by unique (normalizedUniversity + state) so e.g. Amity Rajasthan stays separate from Amity UP
  const grouped = new Map();
  let skippedExisting = new Set();

  for (const line of lines) {
    const parts = line.split("\t").map((p) => p.trim());
    if (parts.length < 5) continue;
    const [mode, rawName, rawType, rawState, rawCourse, rawLevel] = parts;
    if (!rawName || !rawCourse) continue;

    if (isAlreadyExisting(rawName, rawState, existingCols)) {
      skippedExisting.add(`${rawName} (${rawState})`);
      continue;
    }

    const cleanName = titleCase(rawName).replace(/\s+/g, " ").trim();
    const state = rawState.trim();
    const key = `${slugify(cleanName)}__${slugify(state)}`;

    if (!grouped.has(key)) {
      grouped.set(key, {
        name: cleanName,
        type: rawType.trim() || "University",
        state,
        mode: mode || "Online(OL)",
        rawCourses: new Set(),
        courseSlugs: new Set(),
      });
    }
    const entry = grouped.get(key);
    const cleanedCourse = rawCourse.replace(/\s+/g, " ").trim();
    entry.rawCourses.add(`${cleanedCourse}${rawLevel ? ` (${rawLevel.trim()})` : ""}`);
    const mapped = mapCourseSlug(cleanedCourse);
    if (mapped) entry.courseSlugs.add(mapped);
  }

  let created = 0;
  let updated = 0;

  for (const [, uni] of grouped.entries()) {
    // Disambiguate duplicate names across states (e.g. Amity University Rajasthan)
    let slug = slugify(uni.name);
    if (existingIds.has(slug) || slug === "amity-university") {
      slug = slugify(`${uni.name}-${uni.state}`);
    }
    const finalName =
      slug === "amity-university-rajasthan" ? "Amity University Rajasthan" : uni.name;

    const logo = generateLogoSvg(finalName, slug);
    const campus = generateBannerSvg(finalName, uni.type, uni.state, slug);

    const courseListArr = Array.from(uni.rawCourses).slice(0, 30);
    const coursesOffered = Array.from(uni.courseSlugs);
    const shortName =
      finalName.length > 28
        ? `${finalName.split(" ").slice(0, 2).join(" ")} Online`
        : finalName;

    const about = `${finalName} is a recognised ${uni.type} located in ${uni.state}, India offering Online (OL) degree programmes across UG and PG disciplines.\n\nProgrammes listed (${courseListArr.length}):\n• ${courseListArr.join("\n• ")}\n\nNote: Programme fees, NAAC grade, NIRF ranking, and exact eligibility criteria vary by session—verify current details directly on the official university website and UGC-DEB portal (deb.ugc.ac.in) before applying.`;

    const existingDoc = await dbCol.findOne({ id: slug });
    if (existingDoc) {
      updated++;
      continue;
    }

    maxOrder += 1;
    await dbCol.insertOne({
      id: slug,
      name: finalName,
      shortName,
      location: { city: uni.state, state: uni.state },
      type: uni.type,
      established: null,
      nirfRanking: null,
      naacGrade: null,
      fees: {},
      avgPackage: null,
      highestPackage: null,
      coursesOffered,
      logo,
      campus,
      about,
      topRecruiters: [],
      cutoff: {},
      order: maxOrder,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    created++;
    existingIds.add(slug);
  }

  console.log(`\nSkipped already-existing universities (${skippedExisting.size}):`);
  for (const s of skippedExisting) console.log(`  - ${s}`);
  console.log(`\nCreated NEW university pages: ${created}`);
  console.log(`Already present by slug (skipped): ${updated}`);
  console.log(`Generated logos in: public/universities/logos/`);
  console.log(`Generated banners in: public/universities/banners/`);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
