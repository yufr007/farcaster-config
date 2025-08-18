/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages deployment configuration
  output: 'export',
  trailingSlash: true,
  distDir: 'docs',
  basePath: '/farcaster-config',
  assetPrefix: '/farcaster-config',
  images: {
    unoptimized: true
  },
  // Silence warnings
  // https://github.com/WalletConnect/walletconnect-monorepo/issues/1908
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    return config;
  },
  // Disable ESLint during builds for development
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable TypeScript errors during builds for development
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
