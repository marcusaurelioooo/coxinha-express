import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://coxinhaexpress.com.br";
  const hoje = new Date();

  return [
    {
      url: base,
      lastModified: hoje,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
