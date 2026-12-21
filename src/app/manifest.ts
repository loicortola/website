import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Loïc Ortola",
    short_name: "Loïc Ortola",
    description: "CTO for platforms, automation and AI",
    start_url: "/",
    display: "standalone",
    background_color: "#121b21",
    theme_color: "#121b21",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
