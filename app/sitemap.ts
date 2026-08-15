import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, priority: 1, changeFrequency: "monthly" },
    { url: `${siteUrl}/servicios`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/proyectos`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/nosotros`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${siteUrl}/contacto`, priority: 0.7, changeFrequency: "yearly" },
    {
      url: `${siteUrl}/aviso-de-privacidad`,
      priority: 0.2,
      changeFrequency: "yearly",
    },
  ];

  const projectPages: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/proyectos/${project.slug}`,
    priority: 0.6,
    changeFrequency: "yearly",
  }));

  return [...pages, ...projectPages].map((page) => ({ ...page, lastModified }));
}
