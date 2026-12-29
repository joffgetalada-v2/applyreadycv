/**
 * Monetization configuration for ApplyReadyCV.
 *
 * Optional features render only when configured below. To enable or update a
 * feature, add your real values and redeploy. All links are public
 * (Ko-fi username, affiliate/checkout URLs), so keeping them in this file is fine.
 *
 * Guiding rules (keep the honest, privacy-first brand intact):
 * - The checker stays 100% free — products are an optional add-on, never a paywall.
 * - Every affiliate link must be genuinely useful and clearly disclosed
 *   (they render with rel="sponsored" and a visible "affiliate" label).
 * - No product may claim guaranteed interviews or ATS approval.
 */

// --- Donations (Ko-fi / Buy Me a Coffee) -----------------------------------
// Your Ko-fi username from ko-fi.com/<username>. Leave "" to hide the Ko-fi CTA.
export const KOFI_USERNAME = "";
export const hasKofi = KOFI_USERNAME.trim().length > 0;
export const kofiUrl = hasKofi
  ? `https://ko-fi.com/${KOFI_USERNAME.trim()}`
  : "";

// --- Your own digital products (Gumroad / Lemon Squeezy / Payhip) ----------
export type DigitalProduct = {
  /** Product name, e.g. "ATS Resume Template Pack". */
  title: string;
  /** One or two honest sentences about what the buyer gets. */
  description: string;
  /** Display price, e.g. "$9" (display only — checkout is handled externally). */
  price?: string;
  /** Hosted checkout / product URL (Gumroad, Lemon Squeezy, Payhip, Ko-fi Shop). */
  href: string;
  /** Optional short badge, e.g. "Bestseller" or "New". */
  badge?: string;
  /** Optional bullet list of what's included. */
  includes?: string[];
};

// Add products here to activate the /templates page + its nav/sitemap entries.
export const digitalProducts: DigitalProduct[] = [
  {
    title: "ATS-Friendly Resume Template Bundle",
    description:
      "Choose a clean, single-column starting point for an entry-level, experienced, or career-change resume. Edit it with your own information using a Word-compatible editor.",
    price: "$9 USD",
    href: "https://payhip.com/b/gslX3",
    badge: "One-time purchase",
    includes: [
      "8 editable DOCX files: 3 resume layouts and a matching cover letter in both A4 and US Letter sizes",
      "2-page quick-start guide and ATS checklist",
      "Fictional filled resume example (PDF)",
      "Instant ZIP download with a personal-use license",
    ],
  },
];
export const hasDigitalProducts = digitalProducts.length > 0;

// --- Affiliate "Recommended tools" -----------------------------------------
// Tools are grouped by context; each guide/page maps to one context. A block
// only renders when that context has at least one tool configured.
export type ToolContext =
  | "writing"
  | "freelance"
  | "remote"
  | "upskilling"
  | "design"
  | "general";

export type AffiliateTool = {
  name: string;
  /** Why it's genuinely useful for this reader — no overclaiming. */
  description: string;
  /** Your affiliate tracking URL. */
  href: string;
  /** Optional button label, defaults to "Visit". */
  cta?: string;
};

export const affiliateTools: Record<ToolContext, AffiliateTool[]> = {
  writing: [],
  freelance: [],
  remote: [],
  upskilling: [],
  design: [],
  general: [],
};

export function toolsForContext(context: ToolContext): AffiliateTool[] {
  return affiliateTools[context] ?? [];
}

export const hasAnyAffiliateTools = Object.values(affiliateTools).some(
  (list) => list.length > 0,
);

/** Map a guide slug to the most relevant affiliate context. */
export function affiliateContextForGuide(slug: string): ToolContext {
  const writing = new Set([
    "how-to-write-a-resume",
    "how-to-write-a-cover-letter",
    "cover-letter-examples",
    "resume-action-verbs-power-words",
    "resume-summary-examples",
    "resume-accomplishment-examples",
    "resume-cover-letter-match",
  ]);
  const freelance = new Set([
    "freelance-cv-checklist",
    "freelance-cv-vs-traditional-resume",
    "freelance-cv-examples",
  ]);
  const remote = new Set([
    "remote-job-cv-guide",
    "remote-resume-keywords",
    "remote-cv-template-structure",
  ]);
  const upskilling = new Set([
    "why-not-getting-interviews",
    "resume-skills-section-guide",
    "no-experience-cv-guide",
    "fresh-graduate-cv-philippines",
    "bpo-resume-keywords-philippines",
    "customer-service-resume-keywords-philippines",
    "call-center-resume-sample-philippines",
    "virtual-assistant-resume-keywords",
  ]);

  if (writing.has(slug)) return "writing";
  if (freelance.has(slug)) return "freelance";
  if (remote.has(slug)) return "remote";
  if (upskilling.has(slug)) return "upskilling";
  return "general";
}
