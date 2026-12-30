import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/shared/SocialIcon";
import { projects, getProject, TODO_TEXT } from "@/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

function Sec({ title, items }: { title: string; items: string[] | string }) {
  const list = Array.isArray(items) ? items : [items];
  if (list.every((i) => i === TODO_TEXT)) return null; // hide unwritten sections
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      {list.length === 1 ? <p>{list[0]}</p> : <ul className="list-disc pl-5 space-y-1">{list.map((i) => <li key={i}>{i}</li>)}</ul>}
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="mt-8">
      <Link href="/projects" className="text-sm text-muted link tap">← Projects</Link>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-4">{p.title}</h1>
      <p className="text-muted mt-2">{p.category}{p.year ? ` · ${p.year}` : ""}</p>
      {(p.github || p.demo) && (
        <p className="mt-5 flex flex-wrap gap-3 text-sm">
          {p.github && <a href={p.github} rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-line rounded px-3 py-2 hover:border-accent hover:text-accent transition-colors"><SocialIcon name="GitHub" />GitHub</a>}
          {p.demo && (p.demo.startsWith("/")
            ? <Link href={p.demo} className="inline-flex items-center gap-2 border border-line rounded px-3 py-2 hover:border-accent hover:text-accent transition-colors"><ArrowUpRight className="h-4 w-4" aria-hidden />Live demo</Link>
            : <a href={p.demo} rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-line rounded px-3 py-2 hover:border-accent hover:text-accent transition-colors"><ArrowUpRight className="h-4 w-4" aria-hidden />Live demo</a>)}
        </p>
      )}
      <section className="mt-6"><h2 className="text-xl font-semibold mb-2">Overview</h2><p>{p.summary}</p></section>
      <Sec title="Problem" items={p.problem} />
      <Sec title="Architecture" items={p.architecture} />
      {p.diagram && <pre tabIndex={0} aria-label="Architecture diagram" className="mt-3 p-4 bg-codebg border border-line rounded text-sm overflow-x-auto">{p.diagram}</pre>}
      <section className="mt-8"><h2 className="text-xl font-semibold mb-2">Tech stack</h2><p>{p.tech.join(", ")}</p></section>
      <Sec title="Engineering decisions" items={p.decisions} />
      <Sec title="Challenges" items={p.challenges} />
      <Sec title="Implementation" items={p.implementation} />
      <Sec title="Learnings" items={p.learnings} />
      {projects.length > 1 && <p className="mt-12 pt-6 border-t border-line text-sm text-muted">Next project: <Link className="link text-fg" href={`/projects/${next.slug}`}>{next.title} →</Link></p>}
    </article>
  );
}
