import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAdSenseScript } from "@/components/adsense/google-adsense-script";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/json-ld";
import {
  organizationSchema,
  webApplicationSchema,
  websiteSchema,
} from "@/lib/seo/schema";
import { SITE_NAME, SITE_URL, absoluteUrl, homepageSeo } from "@/lib/site";
import "./globals.css";

const socialImage = {
  url: absoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: "ApplyReadyCV free ATS resume and CV checker for job applications",
};

const twitterImage = {
  url: absoluteUrl("/twitter-image"),
  width: 1200,
  height: 630,
  alt: socialImage.alt,
};

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const isVercelDeployment = process.env.VERCEL === "1";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "career tools",
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: homepageSeo.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: homepageSeo.description,
  keywords: homepageSeo.keywords,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: homepageSeo.title,
    description: homepageSeo.description,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homepageSeo.title,
    description: homepageSeo.description,
    images: [twitterImage],
  },
  alternates: {
    canonical: SITE_URL,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-slate-950">
        <JsonLd
          data={[organizationSchema(), websiteSchema(), webApplicationSchema()]}
        />
        <SiteShell>{children}</SiteShell>
        {isVercelDeployment && <Analytics />}
        <GoogleAdSenseScript />
      </body>
    </html>
  );
}
