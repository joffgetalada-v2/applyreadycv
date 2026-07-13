import type { Metadata } from "next";
import { SimplePageLayout } from "@/components/content/simple-page-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import {
  SITE_CONTACT_EMAIL,
  SITE_LAST_UPDATED,
  supportPages,
} from "@/lib/site";

const page = supportPages.editorial;

export const metadata: Metadata = createPageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function EditorialPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: page.title,
            description: page.description,
            path: page.path,
            keywords: page.keywords,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: page.breadcrumbName, path: page.path },
          ]),
        ]}
      />
      <SimplePageLayout
        eyebrow={`Editorial standards - updated ${SITE_LAST_UPDATED}`}
        title="How ApplyReadyCV creates and reviews guidance"
        intro="ApplyReadyCV publishes practical resume guidance and operates a deterministic browser-based checker. This policy explains how examples, factual claims, updates, and corrections are handled."
        sections={[
          {
            title: "Purpose and scope",
            body: "Content is written to help job seekers review readability, structure, truthful keyword use, and application-specific evidence. It is educational material, not employer-specific instructions, legal advice, or a promise of interviews, job offers, or ATS approval.",
          },
          {
            title: "Original examples and practical value",
            body: "ApplyReadyCV creates its own explanations, checklists, comparison tables, and fictional resume examples. Examples are labeled or written as teaching material and should be adapted only to match a reader's real experience. The site does not republish scraped articles or present invented testimonials as evidence.",
          },
          {
            title: "Research and sources",
            body: "Factual descriptions of applicant tracking systems, file handling, recruiting workflows, or career-document practices are checked against relevant primary or established educational sources when a source is needed. Source links appear on the guide that uses them. General writing examples are presented as editorial guidance rather than universal hiring rules.",
          },
          {
            title: "Checker methodology",
            body: "The checker uses transparent deterministic rules and keyword comparisons in the browser. It reviews common signals such as section presence, readability, job-description overlap, action language, measurable evidence, and mode-specific details. It does not connect to an employer ATS, predict recruiter decisions, or train on submitted resumes.",
          },
          {
            title: "Publication and updates",
            body: "Guides show a publication or last-updated date. Editorial standards require checking that the page matches the live product, avoids unsupported performance claims, uses fictional examples responsibly, and links readers to relevant next steps. Material changes update the page date.",
          },
          {
            title: "Corrections and feedback",
            body: `Readers can report a factual error, broken source, unclear example, or product mismatch at ${SITE_CONTACT_EMAIL}. Corrections are reviewed against the live checker and supporting source before the affected page is updated.`,
            links: [
              { label: "Contact ApplyReadyCV", href: "/contact" },
              { label: "Read the terms and limitations", href: "/terms" },
            ],
          },
          {
            title: "Advertising independence",
            body: "Advertising may help fund hosting and maintenance after monetization is enabled. Advertisers do not write the editorial guidance, change checker scores, receive resume content, or receive favorable coverage. Ads must remain visually separate from navigation, upload controls, and checker actions.",
          },
        ]}
        cta={{ label: "Read resume guides", href: "/guides" }}
      />
    </>
  );
}
