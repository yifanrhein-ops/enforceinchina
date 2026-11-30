import { rm } from "node:fs/promises";
import { resolve, sep } from "node:path";

const distDir = resolve("dist");
const hiddenRoutes = [
  "awwards-and-recognitions",
  "careers",
  "enforcement/case-notes",
  "faq",
  "free-consultation",
  "newsletter",
  "press-and-media",
  "press-releases",
  "system",
  "testimonials",
];

for (const route of hiddenRoutes) {
  const target = resolve(distDir, route);
  if (!target.startsWith(`${distDir}${sep}`)) {
    throw new Error(`Refusing to remove path outside dist: ${target}`);
  }
  await rm(target, { recursive: true, force: true });
}
