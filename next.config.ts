import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Server-rendered listing pages read the listings index from disk at request time
  // (src/lib/listings.ts), so ship it with every route's server bundle.
  outputFileTracingIncludes: {
    "/*": ["./data/listings/site/*.json", "./data/listings/site/details/*.json"],
  },
};

export default nextConfig;
