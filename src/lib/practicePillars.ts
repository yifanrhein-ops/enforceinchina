export const ENFORCEMENT_IDS = [
  "foreign-judgments",
  "arbitral-awards",
  "asset-tracing-preservation",
] as const;

export const DISPUTES_IDS = [
  "china-commercial-litigation-arbitration",
  "shareholder-investment-disputes",
] as const;

export function isDisputePractice(id: string): boolean {
  return (DISPUTES_IDS as readonly string[]).includes(id);
}

export function getPracticeHref(id: string): string {
  return isDisputePractice(id) ? `/disputes/${id}/` : `/enforcement/${id}/`;
}

export function getPracticePillarLabel(id: string): string {
  return isDisputePractice(id) ? "China Disputes" : "Enforcement";
}

export type InsightCategorySlug =
  | "enforcement"
  | "commercial-disputes"
  | "shareholder-investment";

export const INSIGHT_CATEGORIES: {
  slug: InsightCategorySlug;
  label: string;
  description: string;
  practiceHref: string;
  practiceLabel: string;
}[] = [
  {
    slug: "enforcement",
    label: "Enforcement",
    description:
      "Foreign court judgments, New York Convention arbitral awards, reciprocity, service, and onshore asset recovery.",
    practiceHref: "/enforcement/",
    practiceLabel: "View Enforcement practice scope",
  },
  {
    slug: "commercial-disputes",
    label: "Commercial Disputes",
    description:
      "China-seated commercial litigation, CIETAC / BAC / SCIA arbitration, and PRC procedural strategy.",
    practiceHref: "/disputes/china-commercial-litigation-arbitration/",
    practiceLabel: "View Commercial Litigation & Arbitration scope",
  },
  {
    slug: "shareholder-investment",
    label: "Shareholder & Investment",
    description:
      "Equity repurchase (VAM), corporate control, PRC Company Law, and private equity exit disputes.",
    practiceHref: "/disputes/shareholder-investment-disputes/",
    practiceLabel: "View Shareholder & Investment Disputes scope",
  },
];

export function getInsightCategoryMeta(slug?: string) {
  return INSIGHT_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const TAG_LABELS: Record<string, string> = {
  "us-judgments": "U.S. Judgments",
  "judgment-enforcement": "Judgment Enforcement",
  reciprocity: "Reciprocity",
  "hague-service": "Hague Service",
  "civil-procedure": "Civil Procedure",
  arbitration: "Arbitration",
  "new-york-convention": "New York Convention",
  icc: "ICC",
  siac: "SIAC",
  hkiac: "HKIAC",
  "asset-preservation": "Asset Preservation",
  "property-preservation": "Property Preservation",
  "freezing-orders": "Freezing Orders",
  enforcement: "Enforcement",
  "commercial-litigation": "Commercial Litigation",
  "shareholder-disputes": "Shareholder Disputes",
};

export function formatTagLabel(slug: string): string {
  const key = slugifyTag(slug);
  if (TAG_LABELS[key]) return TAG_LABELS[key];
  return key
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}
