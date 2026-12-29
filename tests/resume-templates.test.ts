import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TemplatesPage from "../app/templates/page";
import GuidesIndexPage from "../app/guides/page";
import { GuideArticleLayout } from "../components/guides/guide-article-layout";
import { getGuideBySlug } from "../lib/guides";
import { GET as pricingPage } from "../app/pricing.md/route";
import { footerNav, primaryNav, sitemapRoutes } from "../lib/site";

test("templates page offers the paid resume bundle through the hosted checkout", () => {
  const html = renderToStaticMarkup(createElement(TemplatesPage));

  assert.match(html, /ATS-Friendly Resume Template Bundle/i);
  assert.match(html, /\$9 USD/);
  assert.match(html, /8 editable DOCX/);
  assert.match(html, /A4 and US Letter/i);
  assert.match(html, /href="https:\/\/payhip\.com\/b\/gslX3"/);
  assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /checker does not require any purchase/i);
  assert.match(html, /cannot guarantee interviews or ATS approval/i);
});

test("the optional templates page is discoverable without a checker purchase", () => {
  assert.ok(primaryNav.some((item) => item.href === "/templates"));
  assert.ok(footerNav.some((item) => item.href === "/templates"));
  assert.ok(sitemapRoutes.includes("/templates"));
  assert.ok(primaryNav.some((item) => item.href === "/#checker"));
});

test("pricing distinguishes the free checker from the optional one-time download", async () => {
  const text = await pricingPage().text();
  assert.match(text, /Price: \$0/);
  assert.match(text, /There are no paid plans/);
  assert.match(text, /optional.+\$9 USD/i);
  assert.match(text, /https:\/\/applyreadycv\.com\/templates/);
});

test("resume formatting readers can discover templates without a paywall", () => {
  const guide = getGuideBySlug("ats-resume-formatting-tips");
  assert.ok(guide);
  const article = renderToStaticMarkup(createElement(GuideArticleLayout, { guide }));
  assert.match(article, /href="\/templates"/);
  assert.match(article, /Optional paid toolkit/);
  assert.match(article, /free checker/i);

  const hub = renderToStaticMarkup(createElement(GuidesIndexPage));
  assert.match(hub, /href="\/templates"/);
  assert.match(hub, /Optional paid toolkit/);
});

test("unrelated editorial guides do not display template promotion", () => {
  const guide = getGuideBySlug("how-to-answer-expected-salary");
  assert.ok(guide);
  const article = renderToStaticMarkup(createElement(GuideArticleLayout, { guide }));
  assert.doesNotMatch(article, /Optional paid toolkit/);
});
