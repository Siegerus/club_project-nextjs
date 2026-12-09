import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbopackFileSystemCacheForDev: false, // Отключает сохранение кэша Turbopack на диск
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com", // домен, где лежат аватары
        port: "",
      },
    ],
  },
};

export default nextConfig;
