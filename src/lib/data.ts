import fs from "node:fs";
import path from "node:path";

/** Recorded demo data for a project, from demo-data/<slug>/data.json, or null. */
export function loadDemo(slug: string): unknown | null {
  const f = path.join(process.cwd(), "demo-data", slug, "data.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}
export function hasDemo(slug: string) {
  return fs.existsSync(path.join(process.cwd(), "demo-data", slug, "data.json"));
}
