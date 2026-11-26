import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "projects");
const preferred = [".png", ".jpg", ".jpeg", ".webp"];

/** Returns the cover for a project: your own image if present, otherwise the generated SVG placeholder. Runs at build time. */
export function coverFor(slug: string): string {
  for (const ext of preferred) {
    if (fs.existsSync(path.join(dir, slug + ext))) return `/projects/${slug}${ext}`;
  }
  return `/projects/${slug}.svg`;
}
