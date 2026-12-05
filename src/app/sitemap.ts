import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes = ["", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
