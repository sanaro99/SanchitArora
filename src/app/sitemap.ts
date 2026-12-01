import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  return [
    { url: DATA.url },
    { url: `${DATA.url}/blog` },
    { url: `${DATA.url}/kalp` },
    { url: `${DATA.url}/kalp/privacy` },
    { url: `${DATA.url}/kalp/support` },
    ...posts.map((post) => ({ url: `${DATA.url}/blog/${post.slug}` })),
  ];
}
