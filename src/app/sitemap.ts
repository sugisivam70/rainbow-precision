import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rainbowprecision.in";
  const routes = [
    "",
    "/about/",
    "/capabilities/",
    "/industries/",
    "/infrastructure/",
    "/projects/",
    "/contact/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.85,
  }));
}
