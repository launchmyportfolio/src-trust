import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://src-trust.org";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date()
    },
    {
      url: `${baseUrl}/admin/login`,
      lastModified: new Date()
    },
    {
      url: `${baseUrl}/donate/success`,
      lastModified: new Date()
    }
  ];
}
