import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents:true,
  /* config options here */
  experimental:{
    turbopackFileSystemCacheForDev:true,
  }
};

export default nextConfig;
