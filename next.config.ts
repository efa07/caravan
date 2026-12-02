import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.html": {
        condition: { query: /[?&]raw(?=&|$)/ },
        type: "raw",
      },
    },
  },
};

export default nextConfig;
