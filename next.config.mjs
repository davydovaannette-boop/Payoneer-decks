/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["jszip", "pptxgenjs"],
  },
};
export default nextConfig;
