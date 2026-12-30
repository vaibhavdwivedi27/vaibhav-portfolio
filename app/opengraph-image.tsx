import { ogImage, ogSize } from "@/lib/seo/og";
import { site } from "@/content/site";

export const size = ogSize;
export const contentType = "image/png";
export default function OG() { return ogImage(site.name); }
