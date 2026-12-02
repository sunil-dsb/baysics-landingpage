import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30");
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [`${site.url}/og-baysics-v6.jpg`] },
    { url: `${site.url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/demo`, lastModified, changeFrequency: "yearly", priority: 0.9 },
  ];
}
