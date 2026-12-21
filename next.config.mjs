/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["clarity.microsoft.com"],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ],
  },
};

export default nextConfig;
