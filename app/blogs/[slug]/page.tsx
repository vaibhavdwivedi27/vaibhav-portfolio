import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import { getPosts, getPost, getToc } from "@/lib/mdx/posts";
import { formatDate } from "@/lib/utils";
import { site } from "@/content/site";

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/blogs/${p.slug}` }, openGraph: { type: "article", publishedTime: p.date } } : {};
}

export default async function Article({ params }: PageProps<"/blogs/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const all = getPosts();
  const i = all.findIndex((p) => p.slug === post.slug);
  const newer = all[i - 1], older = all[i + 1];
  const toc = getToc(post.content);
  return (
    <article className="mt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, author: { "@type": "Person", name: site.name } }).replace(/</g, "\\u003c") }} />
      <Link href="/blogs" className="text-sm text-muted link">← Blogs</Link>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-4">{post.title}</h1>
      <p className="text-muted text-sm mt-2">{formatDate(post.date)} · {post.readingTime} min read{post.draft && " · draft"}</p>
      {toc.length > 2 && (
        <nav aria-label="Table of contents" className="mt-6 text-sm border-l border-line pl-4">
          <p className="text-muted mb-1">Contents</p>
          <ul className="space-y-0.5">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="link">{t.text}</a></li>)}</ul>
        </nav>
      )}
      <div className="prose mt-6">
        <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, [rehypeHighlight, { detect: false }]] } }} />
      </div>
      <nav aria-label="Article navigation" className="mt-10 pt-6 border-t border-line flex justify-between gap-4 text-sm">
        {older ? <Link className="link" href={`/blogs/${older.slug}`}>← {older.title}</Link> : <span />}
        {newer ? <Link className="link text-right" href={`/blogs/${newer.slug}`}>{newer.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
