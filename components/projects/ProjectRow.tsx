import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

export default function ProjectRow({ p, large }: { p: Project; large?: boolean }) {
  return (
    <li className={large ? "py-6" : "py-4"}>
      <Link href={`/projects/${p.slug}`} className="group block">
        <div className="flex items-baseline gap-2">
          <span className={`font-medium group-hover:text-accent transition-colors ${large ? "text-xl" : ""}`}>{p.title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden />
          <span className="ml-auto text-xs text-muted shrink-0">{p.category}{p.year ? ` · ${p.year}` : ""}</span>
        </div>
        <p className={`text-muted mt-1 ${large ? "text-base" : ""}`}>{p.summary}</p>
        <p className="font-mono text-xs text-muted mt-2">{p.tech.join(" · ")}</p>
      </Link>
    </li>
  );
}
