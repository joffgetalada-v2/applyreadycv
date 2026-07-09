import assert from "node:assert/strict";
import test from "node:test";
import { EDITORIAL_AUTHOR } from "../lib/editorial";
import { guidePages } from "../lib/guides";
import {
  canonicalSeoLandingPageList,
  seoLandingPages,
} from "../lib/seo-landing-pages";
import { contentPages, homepageSeo } from "../lib/site";

test("homepage, ATS landing page, and ATS guide target distinct intents", () => {
  const guide = guidePages.find(
    (item) => item.slug === "ats-resume-checker-guide",
  );

  assert.match(homepageSeo.title, /Free Resume & CV Checker/i);
  assert.match(
    contentPages.ats.metadataTitle,
    /Interactive ATS Resume Checker/i,
  );
  assert.match(guide?.metadataTitle ?? "", /How ATS Resume Checkers Work/i);
});

test("ATS guide includes editorial authorship and authoritative sources", () => {
  const guide = guidePages.find(
    (item) => item.slug === "ats-resume-checker-guide",
  );

  assert.equal(EDITORIAL_AUTHOR.name, "ApplyReadyCV Editorial Team");
  assert.ok((guide?.sources?.length ?? 0) >= 2);
  assert.ok(
    guide?.sections.some((section) => /methodology/i.test(section.title)),
  );
  assert.ok(
    guide?.sections.some((section) =>
      /sample report walkthrough/i.test(section.title),
    ),
  );
});

test("ATS pages reference current product screenshots with fictional data", () => {
  const guide = guidePages.find(
    (item) => item.slug === "ats-resume-checker-guide",
  );
  const walkthrough = guide?.sections.find((section) =>
    /sample report walkthrough/i.test(section.title),
  );

  assert.equal(
    contentPages.ats.screenshot?.src,
    "/screenshots/general-resume-checker.png",
  );
  assert.equal(
    walkthrough?.image?.src,
    "/screenshots/sample-general-report.png",
  );
  assert.match(walkthrough?.image?.caption ?? "", /fictional/i);
});

test("requested SEO landing pages and PH guide cluster are represented", () => {
  const canonicalLandingPaths = new Set(
    canonicalSeoLandingPageList.map((page) => page.path),
  );
  const guideSlugs = new Set(guidePages.map((guide) => guide.slug));

  [
    "/resume-checker",
    "/cv-checker",
    "/free-resume-checker",
    "/free-cv-checker",
    "/resume-score-checker",
  ].forEach((path) => assert.equal(canonicalLandingPaths.has(path), true));

  assert.equal(
    seoLandingPages.resumeCheckerNoSignUp.canonicalPath,
    "/free-resume-checker",
  );
  assert.equal(canonicalLandingPaths.has("/resume-checker-no-sign-up"), false);

  [
    "bpo-resume-keywords-philippines",
    "virtual-assistant-resume-keywords",
    "customer-service-resume-keywords-philippines",
    "fresh-graduate-cv-philippines",
    "call-center-resume-sample-philippines",
    "remote-resume-keywords",
    "freelance-cv-checklist",
  ].forEach((slug) => assert.equal(guideSlugs.has(slug), true));
});
