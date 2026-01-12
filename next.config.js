/** @type {import('next').NextConfig} */
const nextConfig = {
  /* 1. This generates the 'out' folder for Netlify Drop */
  output: "export",

  /* 2. This prevents 404s by creating folder-based routing (e.g., /team/index.html) */
  trailingSlash: true,

  /* 3. Static exports don't support Next.js default Image Optimization */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
