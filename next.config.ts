import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  async redirects() {
    const cypress =
      "https://signature-3d-web-production.up.railway.app/cinematic/property-walkthrough";
    const toCypress = (source: string) => ({ source, destination: cypress, permanent: false });
    const hvac = ["pacific-peak", "hvac", "hvac-demo"].flatMap((slug) => [
      toCypress("/cinematic/" + slug),
      toCypress("/cinematic/" + slug + "/:path*"),
      toCypress("/demo/" + slug),
      toCypress("/demo/" + slug + "/:path*"),
      toCypress("/cinematic-hub/" + slug),
      toCypress("/portfolio/" + slug),
    ]);
    const retired = ["showroom"].flatMap((slug) => [
      { source: "/cinematic/" + slug, destination: "/cinematic-hub", permanent: false },
      { source: "/cinematic-hub/" + slug, destination: "/cinematic-hub", permanent: false },
    ]);
    // Old links to a removed demo go to the Cinematic Hub.
    const removed = ["/cinematic/tower", "/cinematic-hub/tower"].map(
      (source) => ({ source, destination: "/cinematic-hub", permanent: false }),
    );
    return [...hvac, ...retired, ...removed];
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
