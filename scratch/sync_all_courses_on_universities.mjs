import fs from "fs";
import path from "path";
import mongoose from "mongoose";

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

function mapCourseSlug(rawCourse) {
  const c = String(rawCourse || "").toUpperCase();
  if (c.includes("JOURNALISM") || c.includes("MASS COMMUNICATION") || c.includes("MEDIA AND COMMUNICATION")) {
    return c.includes("BACHELOR") ? "bachelor-of-arts" : "master-of-arts-in-journalism-mass-communication";
  }
  if (c.includes("DATA SCIENCE") || c.includes("DATA ANALYTICS") || c.includes("BUSINESS ANALYTICS") || c.includes("ARTIFICIAL INTELLIGENCE") || c.includes("BIG DATA")) {
    if (c.includes("BACHELOR OF COMPUTER")) return "bachelor-of-computer-applications";
    if (c.includes("MASTER OF COMPUTER")) return "master-of-computer-applications";
    if (c.includes("MASTER OF BUSINESS")) return "mba";
    if (c.includes("MASTER OF SCIENCE") || c.includes("POST GRADUATE DIPLOMA")) return "msc-data-science";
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

// Resolve TSV university row to its exact MongoDB `colleges.id` slug
function resolveCollegeId(rawName, state, existingMap) {
  const n = rawName.toLowerCase().replace(/[^a-z0-9]/g, "");
  const st = state.toLowerCase().trim();

  if (n.includes("amityuniversity") && st.includes("uttar pradesh")) return "amity-university-online";
  if (n === "manipaluniversity" && st.includes("rajasthan")) return "manipal-university-jaipur-muj";
  if (n.includes("chandigarhuniversity")) return "chandigarh-university";
  if (n.includes("allianceuniversity")) return "alliance-university";
  if (n.includes("paruluniversity")) return "parul-university";
  if (n.includes("jaindeemedtobeuniversity") || n === "jainuniversity") return "jain-deemed-to-be-university";
  if (n.includes("shooliniuniversity")) return "shoolini-university";
  if (n.includes("manavrachna")) return "manav-rachna-international-institute-research-and-studies";
  if (n === "dypatil" || n.includes("dypatiluniversitynavimumbai")) return "d-y-patil-university-navi-mumbai";
  if (n.includes("vivekanandaglobaluniversity")) return "vivekananda-global-university-jaipur";
  if (n.includes("glauniversity")) return "gla-university";
  if (n.includes("sikkimmanipaluniversity")) return "sikkim-manipal-university";
  if (n.includes("uttaranchaluniversity")) return "uttaranchal-university";
  if (n.includes("arkajainuniversity")) return "arka-jain-university";
  if (n.includes("mangalayatanuniversity")) return "mangalayatan-university";
  if (n.includes("galgotiasuniversity")) return "galgotias-university";
  if (n.includes("ajeenkyadypatil")) return "ajeenkya-d-y-patil-university";

  const cleanName = titleCase(rawName).replace(/\s+/g, " ").trim();
  let slug = slugify(cleanName);
  if (existingMap.has(slug)) return slug;
  const withState = slugify(`${cleanName}-${state}`);
  if (existingMap.has(withState)) return withState;
  return null;
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  const dbCol = mongoose.connection.db.collection("colleges");

  const allCols = await dbCol.find({}, { projection: { id: 1, name: 1, coursesOffered: 1 } }).toArray();
  const existingMap = new Map(allCols.map((c) => [c.id, c]));

  const rawText = fs.readFileSync(path.resolve(process.cwd(), "scratch/ugc_raw_list.tsv"), "utf8");
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  const groupedById = new Map();
  for (const line of lines) {
    const parts = line.split("\t").map((p) => p.trim());
    if (parts.length < 5) continue;
    const [mode, rawName, , rawState, rawCourse, rawLevel] = parts;
    const targetId = resolveCollegeId(rawName, rawState, existingMap);
    if (!targetId) continue;

    if (!groupedById.has(targetId)) {
      groupedById.set(targetId, {
        programsMap: new Map(),
        slugs: new Set(),
      });
    }
    const bucket = groupedById.get(targetId);
    const cleanedCourse = rawCourse.replace(/\s+/g, " ").trim();
    const level = (rawLevel || "").trim().toUpperCase() || (cleanedCourse.toUpperCase().startsWith("B") ? "UG" : "PG");
    const progKey = `${cleanedCourse.toLowerCase()}__${level}`;
    if (!bucket.programsMap.has(progKey)) {
      bucket.programsMap.set(progKey, {
        name: cleanedCourse,
        level,
        mode: mode || "Online(OL)",
      });
    }
    const slug = mapCourseSlug(cleanedCourse);
    if (slug) bucket.slugs.add(slug);
  }

  let updatedCount = 0;
  for (const [id, data] of groupedById.entries()) {
    const existingDoc = existingMap.get(id);
    const mergedSlugs = Array.from(
      new Set([...(existingDoc?.coursesOffered || []), ...data.slugs])
    );
    const onlinePrograms = Array.from(data.programsMap.values()).sort((a, b) => {
      if (a.level !== b.level) return a.level.localeCompare(b.level);
      return a.name.localeCompare(b.name);
    });

    await dbCol.updateOne(
      { id },
      {
        $set: {
          coursesOffered: mergedSlugs,
          onlinePrograms,
          updatedAt: new Date(),
        },
      }
    );
    updatedCount++;
  }

  console.log(`Synced onlinePrograms + coursesOffered across ${updatedCount} universities.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
