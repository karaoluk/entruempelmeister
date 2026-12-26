import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Beim statischen Export gibt es keinen Bild-Server; die Bilder in public/images sind schon verkleinert.
  images: { unoptimized: true },
};

export default nextConfig;
