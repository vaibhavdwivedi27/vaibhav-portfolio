import { ogImage, ogSize } from "@/lib/seo/og";
import { getPost } from "@/lib/mdx/posts";

export const size = ogSize;
export const contentType = "image/png";

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const item = getPost((await params).slug);
  return ogImage(item?.title ?? "Not found", "Blogs");
}
