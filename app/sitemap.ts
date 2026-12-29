import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://va-web-studio.vercel.app";

  return ["", "/work", "/work/echo-air-group", "/work/arclight", "/platform-preview", "/services", "/process", "/about", "/faq", "/contact", "/request", "/privacy"].map((path) => ({
    url: baseUrl + path,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}