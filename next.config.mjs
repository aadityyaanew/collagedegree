/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["clarity.microsoft.com"],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" }
    ],
  },
  async redirects() {
    return [
      { source: "/aboutus", destination: "/about", permanent: true },
      { source: "/universities", destination: "/colleges", permanent: true },
      { source: "/universities/:slug", destination: "/colleges/:slug", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
