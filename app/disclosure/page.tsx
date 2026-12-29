import type { Metadata } from "next";
import { SimplePageLayout } from "@/components/content/simple-page-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { SITE_CONTACT_EMAIL, SITE_LAST_UPDATED } from "@/lib/site";

const PATH = "/disclosure";
const TITLE = "Advertising & Affiliate Disclosure";
const DESCRIPTION =
  "How ApplyReadyCV is funded — optional donations, optional templates, and clearly labeled affiliate links — and why none of it affects the checker's score or our guidance.";

export const metadata: Metadata = createPageMetadata({
  title: `${TITLE} | ApplyReadyCV`,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "ApplyReadyCV disclosure",
    "affiliate disclosure",
    "advertising disclosure",
    "editorial independence",
  ],
});

export default function DisclosurePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: TITLE,
            description: DESCRIPTION,
            path: PATH,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Disclosure", path: PATH },
          ]),
        ]}
      />
      <SimplePageLayout
        eyebrow={`Disclosure - updated ${SITE_LAST_UPDATED}`}
        title={TITLE}
        intro="ApplyReadyCV is free to use and intends to stay that way. This page explains the few ways the site is supported and our commitment to keeping guidance honest and independent."
        sections={[
          {
            title: "The checker is free and independent",
            body: "The resume and CV checker is free, requires no account, and analyzes your text in your browser. How the site earns money never changes your score, the recommendations, or which issues we flag.",
            items: [
              "No pay-to-improve-your-score, ever.",
              "Sponsors and affiliate partners cannot alter guidance.",
              "Resume and job-description text are never shared with advertising or affiliate partners.",
            ],
          },
          {
            title: "Optional donations",
            body: "If the tool helped you, you can leave a voluntary tip. Donations support hosting and improvements and are not a payment for advice, certification, ATS approval, interviews, or job placement.",
            links: [{ label: "Support ApplyReadyCV", href: "/support" }],
          },
          {
            title: "Optional templates and toolkits",
            body: "We offer optional paid resume and cover letter templates for people who prefer a ready-made starting point. Checkout and downloads take place externally on Payhip, and no resume or job-description text is passed there by ApplyReadyCV. Buying templates is never required to use the checker or read any guide, and no template can guarantee interviews or ATS approval.",
            links: [{ label: "Browse optional resume templates", href: "/templates" }],
          },
          {
            title: "Affiliate links",
            body: "Some guides include links to third-party tools we consider genuinely useful (for example, writing tools, design tools, portfolio hosting, or courses). Some of these are affiliate links, marked as such, which means we may earn a small commission if you sign up or buy — at no extra cost to you. We only recommend tools we would suggest anyway, and we do not repeat any marketing claims we cannot stand behind.",
            items: [
              "Affiliate links are labeled and use a sponsored link attribute.",
              "Commissions do not influence our reviews, scores, or rankings.",
              "You are never required to use a recommended tool.",
            ],
          },
          {
            title: "Advertising",
            body: "If display advertising is enabled in the future, ads will be clearly separated from the checker and from editorial content, and the privacy and cookie policies describe how advertising cookies work.",
            links: [
              { label: "Privacy policy", href: "/privacy" },
              { label: "Cookie policy", href: "/cookie-policy" },
            ],
          },
          {
            title: "Questions",
            body: `Contact ${SITE_CONTACT_EMAIL} with any questions about how the site is funded or how a specific link is classified.`,
            links: [{ label: "Contact ApplyReadyCV", href: "/contact" }],
          },
        ]}
      />
    </>
  );
}
