import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the content editor (public/admin/index.html, Sveltia CMS) at /admin.
  async rewrites() {
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
};

export default nextConfig;
