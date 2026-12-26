/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: false, cpus: 2,
  },
};

module.exports = nextConfig;
