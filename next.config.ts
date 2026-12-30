import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      "showroom",
      "tower",
    ].flatMap((slug) => [
      {
        source: "/cinematic/" + slug,
        destination: "/cinematic-hub",
        permanent: false,
      },
      {
        source: "/cinematic-hub/" + slug,
        destination: "/cinematic-hub",
        permanent: false,
      },
    ]);
  },
  async headers() {
    return [
      {
        source: "/work/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
