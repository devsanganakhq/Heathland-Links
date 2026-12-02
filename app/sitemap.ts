import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://heathlandlinks.com", changeFrequency: "monthly", priority: 1 },
    { url: "https://heathlandlinks.com/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
