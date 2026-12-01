import type { MetadataRoute } from "next";
import { policyPages, servicePages } from "@/lib/site-content";

const siteUrl = "https://restorehealthservices.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = [
    "",
    "/about",
    ...servicePages.map((service) => "/services/" + service.slug),
    "/services/contact-us",
    ...policyPages.map((page) => "/" + page.slug),
  ];

  return publicPaths.map((path) => ({
    url: siteUrl + path,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services/") ? 0.8 : 0.5,
  }));
}
