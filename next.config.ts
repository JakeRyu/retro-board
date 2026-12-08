import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output produces a self-contained server bundle in
  // `.next/standalone/` with only the runtime deps it actually uses. Cuts
  // the App Service zip from ~hundreds of MB (full node_modules) to single
  // digits and skips post-deploy `npm install`.
  output: "standalone",
  // The app never uses next/image, so disable the optimizer endpoint
  // (/_next/image) entirely — it sits outside the auth proxy and has been a
  // recurring source of SSRF/DoS/RCE advisories.
  images: { unoptimized: true },
};

export default nextConfig;
