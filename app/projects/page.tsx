import type { Metadata } from "next";
import Page from "@/components/shared/Page";
import ProjectRow from "@/components/projects/ProjectRow";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { getRepos } from "@/lib/github";
import { Star } from "lucide-react";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };

export default async function Projects() {
  const repos = await getRepos(site.githubRepos);
  return (
    <Page title="Things I've built.">
      {(["Professional", "Personal"] as const).map((c, _i, cats) => {
        const multi = cats.filter((x) => projects.some((p) => p.category === x)).length > 1;
        const list = projects.filter((p) => p.category === c);
        return list.length === 0 ? null : (
          <section key={c} className="mb-10">
            {multi && <h2 className="text-sm uppercase tracking-wider text-muted mb-2">{c}</h2>}
            <ul className="divide-y divide-line">{list.map((p) => <ProjectRow key={p.slug} p={p} />)}</ul>
          </section>
        );
      })}
      {repos.length > 0 && (
        <section>
          <h2 className="text-sm uppercase tracking-wider text-muted mb-2">On GitHub</h2>
          <ul className="divide-y divide-line">
            {repos.map((r) => (
              <li key={r.url} className="py-3">
                <a href={r.url} className="link font-medium" rel="noopener noreferrer">{r.name}</a>
                <p className="text-muted">{r.description}</p>
                <p className="text-xs text-muted mt-1 flex items-center gap-3">{r.language}<span className="inline-flex items-center gap-1"><Star className="h-3 w-3" aria-hidden />{r.stars}</span></p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  );
}
