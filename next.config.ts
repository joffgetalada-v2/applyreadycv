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
