import type { NextConfig } from "next";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Deploy targets are toggled by env so the same app runs on both:
 *   - GitHub Pages (interim skeleton host): static export under a repo basePath.
 *   - Vercel / node server (production target): standard output, no basePath.
 *
 * Set DEPLOY_TARGET=pages in the Pages workflow. Anything else = server build.
 */
const isPages = process.env.DEPLOY_TARGET === "pages";
const basePath = isPages ? process.env.PAGES_BASE_PATH ?? "" : "";

const nextConfig: NextConfig = {
  // Pin the workspace root so a stray parent lockfile can't misplace it.
  outputFileTracingRoot: __dirname,
  ...(isPages
    ? {
        output: "export",
        basePath,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
