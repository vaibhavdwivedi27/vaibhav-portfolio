"use client";
import { useState } from "react";
import PostRow from "./PostRow";
import type { Post } from "@/lib/mdx/posts";

const SEARCH_MIN_POSTS = 6; // search is noise below this

export default function BlogList({ posts }: { posts: Post[] }) {
  const [q, setQ] = useState("");
  const showSearch = posts.length >= SEARCH_MIN_POSTS;
  const shown = showSearch ? posts.filter((p) => (p.title + p.description).toLowerCase().includes(q.toLowerCase())) : posts;
  return (
    <>
      {showSearch && (
        <>
          <label className="sr-only" htmlFor="search">Search posts</label>
          <input id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…"
            className="w-full bg-transparent border-b border-line py-2 outline-none focus:border-accent transition-colors" />
        </>
      )}
      {shown.length ? <ul className={`divide-y divide-line ${showSearch ? "mt-6" : ""}`}>{shown.map((p) => <PostRow key={p.slug} post={p} />)}</ul> : <p className="text-muted mt-6">No posts found.</p>}
    </>
  );
}
