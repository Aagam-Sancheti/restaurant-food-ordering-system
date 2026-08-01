import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // MEDO is deliberately exported as static files. This keeps production
  // traffic on Cloudflare's free static-asset path with no Worker invocation.
  output: "export",
};

export default nextConfig;
