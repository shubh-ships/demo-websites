import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are resized by Unsplash's own image CDN. See src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  // English lives at "/", Bahasa Indonesia at "/id". Both render from app/[lang].
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/:path((?!en$|en/|id$|id/|_next/|.*\\..*).*)", destination: "/en/:path" },
    ];
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: false },
      { source: "/en/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
