import type { Metadata } from "next";
import { SimplePageLayout } from "@/components/content/simple-page-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { normalizeAdSenseClientId } from "@/lib/adsense";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import {
  SITE_CONTACT_EMAIL,
  SITE_LAST_UPDATED,
  supportPages,
} from "@/lib/site";

const page = supportPages.privacy;

// Keep advertising disclosures accurate in every deployment: present tense once
// the AdSense publisher id is configured (ads live), "preparing" otherwise.
const adsEnabled = Boolean(
  normalizeAdSenseClientId(process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT),
);

export const metadata: Metadata = createPageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function PrivacyPage() {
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
        eyebrow={`Privacy policy - updated ${SITE_LAST_UPDATED}`}
        title="Privacy at ApplyReadyCV"
        intro="ApplyReadyCV is designed as a local-first resume checker. This policy explains what stays in your browser, what site providers may process, and what will change when advertising is enabled."
        sections={[
          {
            title: "Resumes are not stored",
            body: "The checker analyzes pasted resume text in the current browser session. It does not save uploaded files or resume text to a database.",
            items: [
              "No account is required.",
              "No server-side file storage is used.",
              "No resume content is sold or shared as a product.",
            ],
          },
          {
            title: "Files are processed locally where possible",
            body: "TXT, PDF, and DOCX files are read locally in the browser. If a PDF is scanned or image-based, extraction may not find usable text and the checker will ask you to paste the resume text instead.",
            items: [
              ".txt, .pdf, and .docx files can be loaded locally.",
              "Older .doc files are not parsed; export them as .docx, .pdf, or .txt first.",
              "Google Docs should be downloaded as .docx, .pdf, or .txt before upload.",
              "Bad or unsupported uploads should not crash the checker.",
            ],
          },
          {
            title: "Pasted text is used for the current analysis",
            body: "Resume text and job descriptions are used by deterministic local scoring rules in the browser. The result is generated for your current interaction.",
          },
          {
            title: "Hosting and analytics",
            body: "Vercel hosts ApplyReadyCV and may process normal web-request information needed to deliver and secure the site. Vercel Analytics is used for aggregate traffic and privacy-safe interaction measurement. Analytics events do not include resume text, job-description text, uploaded file contents, file names, applicant names, email addresses, phone numbers, or street addresses.",
            links: [
              {
                label: "Vercel privacy notice",
                href: "https://vercel.com/legal/privacy-policy",
                external: true,
              },
            ],
          },
          {
            title: adsEnabled
              ? "Advertising and Google AdSense"
              : "Advertising when enabled",
            body: adsEnabled
              ? "ApplyReadyCV uses Google AdSense to display advertising that supports hosting and maintenance. Google and its advertising partners use cookies, web beacons, IP addresses, and other device identifiers to serve and personalize ads and to measure ad performance. Advertising technology does not receive your resume or job-description text from the checker; that content is analyzed locally in your browser and is not passed to ad partners."
              : "ApplyReadyCV is preparing to use Google AdSense to support hosting and maintenance. When advertising is enabled, Google and advertising partners may use cookies, web beacons, IP addresses, and other identifiers to serve and measure ads. Advertising technology does not receive resume or job-description text from the checker.",
            links: [
              {
                label: "How Google uses data on partner sites",
                href: "https://policies.google.com/technologies/partner-sites",
                external: true,
              },
              { label: "Read the cookie policy", href: "/cookie-policy" },
            ],
          },
          {
            title: "Consent and privacy choices",
            body: adsEnabled
              ? "For visitors in the EEA, the UK, and Switzerland, a Google-certified consent management platform requests consent before personalized ads are served, and applicable US-state privacy choices are supported. You can review and manage personalized advertising at any time through Google Ads Settings."
              : "Where required, ApplyReadyCV will use a Google-certified consent management platform before personalized ads are served to visitors in the EEA, the UK, and Switzerland. Applicable US-state privacy messages will also be configured. Visitors can manage personalized advertising through Google Ads Settings.",
            links: [
              {
                label: "Google Ads Settings",
                href: "https://adssettings.google.com/",
                external: true,
              },
            ],
          },
          {
            title: "Children's privacy",
            body: "ApplyReadyCV is intended for job seekers and is not directed to children under 13. Do not submit personal information for a child through the site or by email.",
          },
          {
            title: "Your questions and policy updates",
            body: `Contact ${SITE_CONTACT_EMAIL} with privacy questions or correction requests. This page will be updated when a material analytics, advertising, consent, or storage feature changes.`,
            items: [
              "No backend contact form is currently provided.",
              "The checker does not keep account-linked resume history.",
              "The updated date at the top identifies the current policy version.",
            ],
            links: [{ label: "Contact ApplyReadyCV", href: "/contact" }],
          },
        ]}
      />
    </>
  );
}
