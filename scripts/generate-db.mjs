/**
 * بيولّد db.json من src/utils/data.js (بيانات المشروع الحالية).
 * التشغيل مرة واحدة:   npm run db:generate
 */
import { writeFileSync, existsSync, copyFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "src", "utils", "data.js");
const dbPath = path.join(root, "db.json");

const data = await import(pathToFileURL(dataPath).href);

const collections = ["specialties", "doctors", "patients", "admins", "appointments"];
const db = {};

for (const name of collections) {
  const list = Array.isArray(data[name]) ? data[name] : [];
  const ids = list.map((x) => x.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) console.warn(`⚠️  ${name}: ids مكررة -> ${[...new Set(dup)].join(", ")}`);
  if (list.some((x) => x.id === undefined)) console.warn(`⚠️  ${name}: في عناصر من غير id`);
  db[name] = list;
}

if (existsSync(dbPath)) {
  copyFileSync(dbPath, `${dbPath}.bak`);
  console.log("ℹ️  اتعمل نسخة احتياطية: db.json.bak");
}

writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
for (const name of collections) console.log(`✔ ${name}: ${db[name].length}`);
console.log("✅ db.json اتعمل بنجاح");
