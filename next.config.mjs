// Static export for GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is "" locally and "/<repo-name>" on GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  turbopack: { root: import.meta.dirname },
  assetPrefix: basePath || undefined,
};

export default nextConfig;
