// NEXT_PUBLIC_BASE_PATH is only set by .github/workflows/pages.yml.
// Without it (local dev, Netlify), the site builds as usual.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

/** @type {import('next').NextConfig} */
const nextConfig = basePath
  ? {
      output: "export",
      basePath,
      images: { loader: "custom", loaderFile: "./app/lib/pagesImageLoader.ts" },
    }
  : {};

module.exports = nextConfig;
