import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/lib/mdx/posts";

export default function PostRow({ post }: { post: Post }) {
  return (
    <li className="py-3.5">
      <Link href={`/blogs/${post.slug}`} className="group flex flex-col sm:flex-row sm:justify-between sm:gap-6">
        <span className="group-hover:text-accent transition-colors">
          {post.title}<span className="inline-block ml-1.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden>→</span>{post.draft && <span className="ml-2 text-xs text-muted">(draft)</span>}
        </span>
        <span className="text-sm text-muted shrink-0">
          {formatDate(post.date)} · {post.readingTime} min
        </span>
      </Link>
    </li>
  );
}
