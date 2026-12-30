import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProject } from "@/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]/demo">): Promise<Metadata> {
  const p = getProject((await params).slug);
  // Placeholder page: keep it out of search results.
  return { title: p ? `${p.title} demo` : "Demo", robots: { index: false, follow: false } };
}

export default async function Demo({ params }: PageProps<"/projects/[slug]/demo">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <div className="mt-16">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">{p.title}</p>
      <h1 className="text-[clamp(1.875rem,6vw,2.5rem)] leading-tight font-semibold tracking-tight mt-2">Live demo coming soon.</h1>
      <p className="text-muted mt-4 max-w-[52ch]">I&apos;m still getting the hosted version ready. In the meantime, the source code and write-up are available.</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {p.github && <a href={p.github} className="link" rel="noopener noreferrer">View on GitHub</a>}
        <Link href={`/projects/${p.slug}`} className="link">← Back to {p.title}</Link>
      </p>
    </div>
  );
}
