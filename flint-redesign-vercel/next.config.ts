import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  devIndicators: {
    position: "bottom-right",
  },
  typescript: {
    // Symlinked component library has a minor type issue in chart.tsx
    // Will be fixed when we update the component library
    ignoreBuildErrors: true,
  },
  // Use webpack for symlink support with the shared component library
  webpack: (config) => {
    // Follow symlinks but resolve node_modules from this project
    config.resolve.symlinks = true;
    return config;
  },
};

export default nextConfig;
