/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // kalp's support page and privacy policy are static files in public/kalp/.
  async rewrites() {
    return [
      { source: "/kalp", destination: "/kalp/index.html" },
      { source: "/kalp/privacy", destination: "/kalp/privacy.html" },
      { source: "/kalp/support", destination: "/kalp/support.html" },
    ];
  },
};

export default nextConfig;
