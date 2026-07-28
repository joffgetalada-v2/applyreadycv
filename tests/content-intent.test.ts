import assert from "node:assert/strict";
import test from "node:test";
import { EDITORIAL_AUTHOR } from "../lib/editorial";
import { guidePages } from "../lib/guides";
import {
  canonicalSeoLandingPageList,
  seoLandingPages,
} from "../lib/seo-landing-pages";
import {
  contentPages,
  footerNav,
  homepageSeo,
  supportPages,
} from "../lib/site";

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

test("trust and privacy pages remain discoverable", () => {
  const footerPaths = new Set(footerNav.map((item) => item.href));

  assert.equal(supportPages.editorial.path, "/editorial-policy");
  assert.equal(supportPages.cookies.path, "/cookie-policy");
  assert.equal(footerPaths.has(supportPages.editorial.path), true);
  assert.equal(footerPaths.has(supportPages.cookies.path), true);
});

test("indexable guides meet the site's minimum depth floor", () => {
  const flatten = (value: unknown): string => {
    if (typeof value === "string") return value;
    if (Array.isArray(value)) return value.map(flatten).join(" ");
    if (value && typeof value === "object") {
      return Object.values(value).map(flatten).join(" ");
    }
    return "";
  };

  guidePages.forEach((guide) => {
    const wordCount = flatten([guide.intro, guide.sections, guide.faq])
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    assert.ok(
      wordCount >= 360,
      `${guide.path} has only ${wordCount} substantive words`,
    );
  });
});

test("new AdSense support guides include depth, images, tables, and checker paths", () => {
  const flatten = (value: unknown): string => {
    if (typeof value === "string") return value;
    if (Array.isArray(value)) return value.map(flatten).join(" ");
    if (value && typeof value === "object") {
      return Object.values(value).map(flatten).join(" ");
    }
    return "";
  };
  const expectedGuides = [
    "resume-accomplishment-examples",
    "career-change-resume-guide",
    "employment-gap-on-resume",
    "one-page-vs-two-page-resume",
  ];
  const guideBySlug = new Map(guidePages.map((guide) => [guide.slug, guide]));

  expectedGuides.forEach((slug) => {
    const guide = guideBySlug.get(slug);
    const wordCount = flatten([guide?.intro, guide?.sections, guide?.faq])
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    assert.ok(guide, `${slug} should be published`);
    assert.match(guide?.image?.src ?? "", /^\/guide-images\/.+\.webp$/);
    assert.ok(
      guide?.sections.some((section) => (section.tables?.length ?? 0) > 0),
      `${slug} should include a practical table`,
    );
    assert.ok(
      guide?.relatedLinks.some((link) => /checker/i.test(link.label)),
      `${slug} should link readers back to a checker workflow`,
    );
    assert.ok(wordCount >= 600, `${slug} has only ${wordCount} words`);
  });
});

test("visitor growth guides cover application document decisions", () => {
  const expectedGuides = [
    "cv-vs-resume-difference",
    "best-resume-file-format-for-ats",
    "resume-contact-information",
    "linkedin-url-on-resume",
    "resume-cover-letter-match",
  ];
  const guideBySlug = new Map(guidePages.map((guide) => [guide.slug, guide]));

  expectedGuides.forEach((slug) => {
    const guide = guideBySlug.get(slug);

    assert.ok(guide, `${slug} should be published`);
    assert.match(guide?.image?.src ?? "", /^\/guide-images\/.+\.svg$/);
    assert.ok(
      guide?.sections.some((section) => (section.tables?.length ?? 0) > 0),
      `${slug} should include a practical table`,
    );
    assert.ok(
      guide?.sources && guide.sources.length >= 2,
      `${slug} should cite supporting sources`,
    );
    assert.ok(
      guide?.relatedLinks.some((link) => /checker/i.test(link.label)),
      `${slug} should link readers back to a checker workflow`,
    );
  });
});

test("consolidated guide aliases are not published as duplicate articles", () => {
  const guideSlugs = new Set(guidePages.map((guide) => guide.slug));

  [
    "resume-keywords-for-bpo-jobs",
    "fresh-graduate-cv-checker-guide",
    "free-resume-checker-no-email-no-sign-up",
  ].forEach((slug) => assert.equal(guideSlugs.has(slug), false));
});
