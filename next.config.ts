import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimisations de production
  poweredByHeader: false,
  
  // Gestion des erreurs ESLint/TypeScript en build
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // Configuration expérimentale pour server actions
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
