import type { Metadata } from "next";
import { SeoLandingPageLayout } from "@/components/content/seo-landing-page-layout";
import { JsonLd } from "@/components/seo/json-ld";
import {
  seoLandingPageSchemas,
  seoLandingPages,
} from "@/lib/seo-landing-pages";
import { createPageMetadata } from "@/lib/seo/metadata";

const page = seoLandingPages.resumeCheckerPhilippines;

export const metadata: Metadata = createPageMetadata({
  title: page.metadataTitle,
  description: page.metaDescription,
  path: page.path,
  canonicalPath: page.canonicalPath,
  keywords: page.seoKeywords,
});

export default function ResumeCheckerPhilippinesPage() {
  return (
    <>
      <JsonLd data={seoLandingPageSchemas(page)} />
      <SeoLandingPageLayout page={page} />
    </>
  );
}
