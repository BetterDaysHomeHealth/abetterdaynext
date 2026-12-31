import type { NextConfig } from "next";

const TRAINING_APP_URL = "https://quiet-lagoon-7b19.apps.grok.bot";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/training",
        destination: TRAINING_APP_URL,
        permanent: false,
      },
      {
        source: "/training/",
        destination: TRAINING_APP_URL,
        permanent: false,
      },
      {
        source: "/staff",
        destination: `${TRAINING_APP_URL}/`,
        permanent: false,
      },
      {
        source: "/staff/:path*",
        destination: `${TRAINING_APP_URL}/`,
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/staff",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/staff/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
