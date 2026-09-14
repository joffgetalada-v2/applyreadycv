import type { MetadataRoute } from "next";
import { getGuideHeroImage, guidePages } from "@/lib/guides";
import {
  hasRoleKeywordPages,
  roleKeywordPages,
  roleKeywordsIndex,
} from "@/lib/role-keyword-pages";
import { canonicalSeoLandingPageList } from "@/lib/seo-landing-pages";
import { absoluteUrl, sitemapRoutes } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Build/deploy time, so lastmod advances automatically on every deploy
  // instead of being frozen to a hardcoded constant.
  const siteLastModified = new Date();
  const guidesByPath = new Map(guidePages.map((guide) => [guide.path, guide]));
  const routes = [
    "/",
    ...sitemapRoutes,
    ...canonicalSeoLandingPageList.map((page) => page.path),
    ...guidePages.map((guide) => guide.path),
    ...(hasRoleKeywordPages
      ? [roleKeywordsIndex.path, ...roleKeywordPages.map((page) => page.path)]
      : []),
    "/llms.txt",
    "/pricing.md",
  ];

  return [...new Set(routes)].map((route) => {
    const guide = guidesByPath.get(route);
    const heroImage = guide ? getGuideHeroImage(guide) : undefined;
    const isMachineReadable = route === "/llms.txt" || route === "/pricing.md";

    return {
      url: absoluteUrl(route),
      lastModified: guide?.updatedAt
        ? new Date(guide.updatedAt)
        : siteLastModified,
      ...(heroImage ? { images: [absoluteUrl(heroImage.src)] } : {}),
      changeFrequency:
        route === "/" || route === "/guides"
          ? "weekly"
          : isMachineReadable
            ? "monthly"
            : "monthly",
      priority:
        route === "/"
          ? 1
          : route.startsWith("/guides/")
            ? 0.7
            : route.includes("checker")
              ? 0.8
              : isMachineReadable
                ? 0.4
                : 0.6,
    };
  });
}
