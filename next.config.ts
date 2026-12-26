import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "www.abetterdayforyou.com" }],
        destination: "https://abetterdayforyou.com/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.abetterdayforyou.com" }],
        destination: "https://abetterdayforyou.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
