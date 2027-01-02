/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  /* Old addresses that the previous sitemap sent to Google. */
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: true },
      { source: "/contact", destination: "/services", permanent: true },
      { source: "/hop-to-13", destination: "/hopto13", permanent: true },
      { source: "/work/crew", destination: "/crew", permanent: true },
      { source: "/work/cricdeck", destination: "/cricdeck", permanent: true },
      ...["/experience", "/achievements", "/resume"].map((source) => ({ source, destination: "/about", permanent: true })),
    ]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
};

export default nextConfig;
