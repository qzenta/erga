import type { NextConfig } from "next";
import { OWNER_SERVICES_OPEN, OWNER_SERVICE_GUIDES } from "./lib/site";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/property-management",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/listings",
        destination: "/services",
        permanent: true,
      },
      /* Temporary, so the guides can come back at the same address. */
      ...(OWNER_SERVICES_OPEN
        ? []
        : OWNER_SERVICE_GUIDES.map((slug) => ({
            source: `/downloads/${slug}`,
            destination: "/services",
            permanent: false,
          }))),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
