import type { Metadata } from "next";
import Page from "@/components/shared/Page";
import BlogList from "@/components/blog/BlogList";
import { getPosts, plannedTopics } from "@/lib/mdx/posts";

export function generateMetadata(): Metadata {
  const empty = getPosts().length === 0;
  // Keep the placeholder state out of search results until the first post exists.
  return { title: "Blogs", alternates: { canonical: "/blogs" }, ...(empty && { robots: { index: false, follow: true } }) };
}

export default function Blogs() {
  const posts = getPosts();
  return (
    <Page title="Blogs" lead={posts.length ? "Notes on backend engineering, Java and GenAI." : "Notes on backend engineering, Java and GenAI. First posts coming soon."}>
      {posts.length > 0 ? (
        <>
          <BlogList posts={posts} />
          <p className="mt-8 text-sm"><a href="/blogs/rss.xml" className="link">RSS</a></p>
        </>
      ) : (
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted mb-3">Coming soon</h2>
          <ul className="list-disc pl-5 text-muted space-y-1.5">{plannedTopics.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      )}
    </Page>
  );
}
