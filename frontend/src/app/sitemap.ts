import type { MetadataRoute } from "next";
import { siteUrl } from "@/content";
import { posts } from "@/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/clients", "/blog", "/contact", ...posts.map((p) => `/blog/${p.slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
