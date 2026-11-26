import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site builds to plain HTML in /out and can be hosted anywhere (Vercel, Netlify, GitHub Pages).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
