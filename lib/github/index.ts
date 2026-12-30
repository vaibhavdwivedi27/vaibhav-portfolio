export type Repo = { name: string; url: string; description: string | null; language: string | null; stars: number };

// Never throws: site must not depend on GitHub availability.
export async function getRepos(names: string[]): Promise<Repo[]> {
  const out = await Promise.all(
    names.map(async (n) => {
      try {
        const r = await fetch(`https://api.github.com/repos/${n}`, {
          headers: { Accept: "application/vnd.github+json", ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) },
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(4000),
        });
        if (!r.ok) return null; // incl. 403/429 rate limits
        const d = await r.json();
        return { name: d.name, url: d.html_url, description: d.description, language: d.language, stars: d.stargazers_count } as Repo;
      } catch {
        return null;
      }
    }),
  );
  return out.filter((r): r is Repo => r !== null);
}
