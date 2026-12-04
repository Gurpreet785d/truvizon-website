import type { NextConfig } from "next";

/**
 * Static export: the site is plain HTML/CSS/JS and runs on any web host,
 * including Hostinger Premium (no Node.js needed). The contact form posts to
 * public/api/contact.php, which runs on the host's PHP.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
