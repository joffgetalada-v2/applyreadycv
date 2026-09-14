import type { AnalysisMode } from "@/lib/analyzer/types";
import { roleFamilies } from "@/lib/analyzer/roleTaxonomy";
import { roleKeywordContent } from "@/lib/role-keyword-content";

export type RoleKeywordExample = {
  weak: string;
  improved: string;
};

export type RoleKeywordFaq = {
  question: string;
  answer: string;
};

/** Unique editorial content per role (generated); merged with taxonomy data. */
export type RoleKeywordContent = {
  roleId: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  why: string;
  placementTips: string[];
  examples: RoleKeywordExample[];
  faq: RoleKeywordFaq[];
};

export type RoleKeywordPage = RoleKeywordContent & {
  slug: string;
  path: string;
  name: string;
  titles: string[];
  keywords: string[];
  proofSignals: string[];
  senioritySignals: string[];
  primaryMode: AnalysisMode;
};

const familyById = new Map(roleFamilies.map((family) => [family.id, family]));

/**
 * Published role pages: only roles that have unique content AND a matching
 * taxonomy entry. Empty content array => no pages (inert cluster).
 */
export const roleKeywordPages: RoleKeywordPage[] = roleKeywordContent
  .map((content): RoleKeywordPage | null => {
    const family = familyById.get(content.roleId);
    if (!family) {
      return null;
    }
    return {
      ...content,
      slug: family.id,
      path: `/resume-keywords/${family.id}`,
      name: family.name,
      titles: family.titles,
      keywords: family.keywords,
      proofSignals: family.proofSignals,
      senioritySignals: family.senioritySignals,
      primaryMode: family.modeFit[0] ?? "general",
    };
  })
  .filter((page): page is RoleKeywordPage => page !== null);

export const hasRoleKeywordPages = roleKeywordPages.length > 0;

export const roleKeywordsIndex = {
  path: "/resume-keywords",
  title: "Resume Keywords by Job Role",
  metadataTitle: "Resume Keywords by Job Role | ApplyReadyCV",
  metaDescription:
    "Find the resume keywords, tools, and proof signals that matter for specific roles — from IT support and software development to accounting, sales, and healthcare — then check your resume against them for free.",
};

export function getRoleKeywordPage(slug: string): RoleKeywordPage | undefined {
  return roleKeywordPages.find((page) => page.slug === slug);
}
