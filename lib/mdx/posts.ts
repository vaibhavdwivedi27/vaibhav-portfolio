import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  draft: boolean;
  readingTime: number;
  content: string;
};

const dir = path.join(process.cwd(), "content/blog");

// Drafts are visible only in dev, never in production builds.
export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      // Fail the build on bad front matter instead of silently breaking the list/RSS.
      if (!data.title || !data.date || Number.isNaN(Date.parse(data.date)))
        throw new Error(`Invalid front matter in content/blog/${f}: need title and a valid date`);
      return {
        slug: f.replace(/\.mdx$/, ""),
        title: data.title,
        description: data.description ?? "",
        date: new Date(data.date).toISOString().slice(0, 10),
        draft: !!data.draft,
        readingTime: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
        content,
      } as Post;
    })
    .filter((p) => process.env.NODE_ENV !== "production" || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

export function getToc(content: string) {
  return [...content.matchAll(/^##\s+(.+)$/gm)].map((m) => ({
    text: m[1].trim(),
    id: m[1].trim().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s/g, "-"),
  }));
}

// Ideas, not published. Shown on /blogs as "coming soon".
export const plannedTopics = [
  "Understanding Java HashMap Internals",
  "Java Multithreading: Understanding Threads and Concurrency",
  "Exploring RAG and MCP",
  "Building Backend Systems with Spring Boot",
  "Understanding Multi-Agent Architectures",
];
