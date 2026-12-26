import type { NextConfig } from "next";
import { OWNER_SERVICES_OPEN, OWNER_SERVICE_GUIDES } from "./lib/site";

const isDev = process.env.NODE_ENV === "development";
const isPreview = process.env.VERCEL_ENV === "preview";

/* Where the pages may load from and send to. Inline scripts stay allowed,
   because the pages are built ahead of time and can't carry a one-time code.
   Google and Clarity are used only after the visitor accepts. */
const contentPolicy = Object.entries({
  "default-src": "'self'",
  "script-src": `'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms${isDev ? " 'unsafe-eval'" : ""}${isPreview ? " https://vercel.live" : ""}`,
  "style-src": "'self' 'unsafe-inline'",
  "img-src": "'self' data: https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "font-src": "'self'",
  "connect-src": `'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com${isDev ? " ws:" : ""}`,
  "frame-src": isPreview ? "https://vercel.live" : "'none'",
  "frame-ancestors": "'none'",
  "object-src": "'none'",
  "base-uri": "'self'",
  "form-action": "'self'",
})
  .map(([rule, value]) => `${rule} ${value}`)
  .join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      /* The hosting address showed a second copy of the whole site. */
      {
        source: "/:path*",
        has: [{ type: "host", value: "erga-properties.vercel.app" }],
        destination: "https://www.erga.co.za/:path*",
        permanent: true,
      },
      {
        source: "/property-management",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/tools",
        destination: "/resources",
        permanent: true,
      },
      /* Older mails and documents may still load the logo from here. */
      {
        source: "/erga_logo.png",
        destination: "/logo/erga.png",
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
          { key: "Content-Security-Policy", value: contentPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
