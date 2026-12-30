import { ogImage, ogSize } from "@/lib/seo/og";
import { getProject } from "@/content/projects";

export const size = ogSize;
export const contentType = "image/png";

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const item = getProject((await params).slug);
  return ogImage(item?.title ?? "Not found", "Project");
}
