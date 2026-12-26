import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Die Bilder in public/images sind schon verkleinert.
  images: { unoptimized: true },
};

export default nextConfig;
