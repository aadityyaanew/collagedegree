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

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  const cols = await mongoose.connection.db
    .collection("colleges")
    .find({}, { projection: { id: 1, name: 1, shortName: 1, logo: 1, campus: 1, type: 1, location: 1 } })
    .sort({ order: 1, name: 1 })
    .toArray();
  const courses = await mongoose.connection.db
    .collection("courses")
    .find({}, { projection: { slug: 1, name: 1, shortName: 1, level: 1 } })
    .toArray();

  console.log(`EXISTING COLLEGES (${cols.length}):`);
  for (const c of cols) {
    console.log(` - ${c.id} | ${c.name} | ${c.shortName} | ${c.location?.state || ""} | logo:${c.logo || "-"} | campus:${c.campus || "-"}`);
  }
  console.log(`\nEXISTING COURSES (${courses.length}):`);
  for (const c of courses) {
    console.log(` - ${c.slug} | ${c.shortName} | ${c.level} | ${c.name}`);
  }
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
