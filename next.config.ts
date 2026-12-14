import type { NextConfig } from "next";

const basePath = process.env.PAGES_BASE_PATH ?? "";
/** Changes with every build, so pictures replaced under the same file name are fetched again. */
const buildStamp = Date.now().toString(36);

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_BUILD_STAMP: buildStamp },
  devIndicators: false,
  agentRules: false,
  images: { unoptimized: true },
};

export default nextConfig;
