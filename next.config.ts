import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/guides/resume-keywords-for-virtual-assistant-jobs",
        destination: "https://applyreadycv.com/guides/virtual-assistant-resume-keywords",
        permanent: true,
      },
      {
        source: "/guides/resume-keywords-for-bpo-jobs",
        destination: "https://applyreadycv.com/guides/bpo-resume-keywords-philippines",
        permanent: true,
      },
      {
        source: "/guides/fresh-graduate-cv-checker-guide",
        destination: "https://applyreadycv.com/guides/fresh-graduate-cv-philippines",
        permanent: true,
      },
      {
        source: "/guides/free-resume-checker-no-email-no-sign-up",
        destination: "https://applyreadycv.com/free-resume-checker",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.applyreadycv.com",
          },
        ],
        destination: "https://applyreadycv.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
