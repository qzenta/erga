import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/* The icon a phone uses when someone adds the site to their home screen */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Erga",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#1B2A4A",
    icons: [
      { src: "/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/logo/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
