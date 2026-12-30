import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/mdx/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const pages = ["", "/projects", ...(posts.length ? ["/blogs"] : []), "/about", "/now", "/contact"].map((p) => ({ url: site.url + p }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blogs/${p.slug}`, lastModified: p.date })),
  ];
}
