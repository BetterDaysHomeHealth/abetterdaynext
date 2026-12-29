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
    ];
  },
};

export default nextConfig;
