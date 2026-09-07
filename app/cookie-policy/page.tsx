import type { Metadata } from "next";
import { SimplePageLayout } from "@/components/content/simple-page-layout";
import { JsonLd } from "@/components/seo/json-ld";
import { normalizeAdSenseClientId } from "@/lib/adsense";
import { hasAnyAffiliateTools } from "@/lib/monetization";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { SITE_LAST_UPDATED, supportPages } from "@/lib/site";

const page = supportPages.cookies;

// Present tense once AdSense is configured (ads live); "when enabled" otherwise.
const adsEnabled = Boolean(
  normalizeAdSenseClientId(process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT),
);

export const metadata: Metadata = createPageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function CookiePolicyPage() {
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
        eyebrow={`Cookie policy - updated ${SITE_LAST_UPDATED}`}
        title="Cookies and similar technologies"
        intro="This page explains the technologies that may be used when you visit ApplyReadyCV. Resume text and uploaded file contents are not placed in analytics or advertising cookies."
        sections={[
          {
            title: "Checker and essential site functions",
            body: "The resume checker runs in the current browser session and does not require an account cookie. Hosting and security providers may use limited technical information or essential storage to deliver the site, prevent abuse, and keep requests reliable.",
          },
          {
            title: "Vercel Analytics",
            body: "ApplyReadyCV uses Vercel Analytics for aggregate page and interaction measurement. Analytics events are limited to non-sensitive context such as page path, checker mode, whether an analysis was completed, and broad score bands. Resume text, job-description text, file names, names, emails, and phone numbers are not sent as event properties.",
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
              ? "Google AdSense advertising cookies"
              : "Google AdSense when enabled",
            body: adsEnabled
              ? "ApplyReadyCV uses Google AdSense. Google and its advertising partners place or read cookies, use web beacons, process IP addresses, and use other identifiers to serve, limit, personalize, and measure ads. Advertising technology is not used to read resume or job-description text from the checker; resume analysis stays in your browser."
              : "If ApplyReadyCV is approved for Google AdSense and advertising is enabled, Google and its advertising partners may place or read cookies, use web beacons, process IP addresses, and use other identifiers to serve, limit, personalize, and measure ads. Advertising technology is not used to read resume or job-description text from the checker.",
            links: [
              {
                label: "How Google uses data on partner sites",
                href: "https://policies.google.com/technologies/partner-sites",
                external: true,
              },
              {
                label: "Google advertising cookies",
                href: "https://policies.google.com/technologies/ads",
                external: true,
              },
            ],
          },
          {
            title: "Consent and privacy choices",
            body: adsEnabled
              ? "For visitors in the EEA, the UK, and Switzerland, a Google-certified consent management platform requests consent before personalized advertising is served, and applicable US-state privacy choices are supported through the advertising privacy controls. You can also manage personalized advertising through Google Ads Settings."
              : "Before personalized advertising is served where consent is required, ApplyReadyCV will use a Google-certified consent management platform for visitors in the EEA, the UK, and Switzerland. Applicable US-state privacy choices will also be configured through the advertising privacy controls. You can also manage personalized advertising through Google Ads Settings.",
            links: [
              {
                label: "Google Ads Settings",
                href: "https://adssettings.google.com/",
                external: true,
              },
              { label: "Read the full privacy policy", href: "/privacy" },
            ],
          },
          ...(hasAnyAffiliateTools
            ? [
                {
                  title: "Affiliate links",
                  body: "Some pages include affiliate links to third-party tools. If you follow one, the destination site may set its own cookies to attribute a referral. ApplyReadyCV does not receive your resume or job-description text through these links, and affiliate relationships never affect the checker's score or our guidance.",
                  links: [
                    { label: "Read the full disclosure", href: "/disclosure" },
                  ],
                },
              ]
            : []),
          {
            title: "Policy changes",
            body: "This policy will be updated when a material analytics, advertising, consent, or storage feature changes. The updated date at the top identifies the current version.",
          },
        ]}
      />
    </>
  );
}
