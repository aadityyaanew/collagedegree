import fs from "fs";
import path from "path";
import mongoose from "mongoose";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
const db = mongoose.connection.db;
const courses = await db.collection("courses").find({}).toArray();
console.log(`Found ${courses.length} courses:`);
for (const c of courses) {
  console.log(JSON.stringify({
    slug: c.slug,
    name: c.name,
    shortName: c.shortName,
    level: c.level,
    duration: c.duration,
    hasDesc: Boolean(c.description && c.description.length > 60),
    descLen: (c.description || "").length,
    specs: (c.specializations || []).length,
    subjects: (c.subjects || []).length,
    careers: (c.careers || []).length,
    eligibility: Boolean(c.eligibility),
    learningFormat: Boolean(c.learningFormat),
    accreditation: Boolean(c.accreditation),
    semesters: Boolean(c.semesters),
    examMode: Boolean(c.examMode),
    emiInfo: Boolean(c.emiInfo),
    avgSalary: Boolean(c.avgSalary),
    admissionProcess: (c.admissionProcess || []).length,
    highlights: (c.highlights || []).length,
  }));
}
await mongoose.disconnect();
