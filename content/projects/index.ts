// Structured project content. Add/edit entries here; pages render from this.
// Sections equal to TODO_TEXT are hidden on the detail page.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "Personal" | "Professional";
  tech: string[];
  year?: string; // only when verified
  github?: string;
  demo?: string; // internal path or external URL
  problem: string;
  architecture: string[];
  diagram?: string; // plain-text diagram
  decisions: string[];
  challenges: string[];
  implementation: string[];
  learnings: string[];
};

const TODO = "To be written.";

export const projects: Project[] = [
  {
    slug: "urlbit",
    title: "URLBit",
    summary:
      "A high-throughput URL shortener with real-time click analytics. Built with Java 21 and Spring Boot, using Redis caching, atomic rate limiting and asynchronous click buffering to keep redirects fast.",
    category: "Personal",
    tech: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "JWT", "React", "Docker", "Prometheus", "Grafana"],
    year: "2026",
    github: "https://github.com/vaibhavdwivedi27/UrlBit",
    demo: "/projects/urlbit/demo", // placeholder "coming soon" page; swap for the real URL once deployed
    problem:
      "Redirects are read-heavy and latency-sensitive. Counting a click with an UPDATE on every redirect creates a hot-row lock. Abuse (link scraping, quota bypass, request floods) also has to be blocked without slowing redirects.",
    architecture: [
      "Redirect path: Redis first, PostgreSQL on a miss.",
      "Write path: link create and edit go to PostgreSQL, and the cache entry is evicted after the commit.",
      "Analytics path: clicks go into a bounded in-memory queue, and a scheduled worker flushes them to the database in batches.",
      "Observability: Actuator and Micrometer, with Prometheus scraping and Grafana dashboards.",
    ],
    diagram:
      "client -> rate limiter -> redirect --> Redis --(miss)--> PostgreSQL\n                          |\n                          `--> click buffer --(batch flush)--> PostgreSQL",
    decisions: [
      "Link codes: random 7-character Base62 codes, not sequential IDs, so links can't be enumerated.",
      "Click counting: a bounded queue with batch upserts, not a per-click UPDATE.",
      "Rate limiting: a Redis Lua script running a sliding window, so limits hold across several instances.",
      "Caching: cache-aside, evicting after the database commit, and falling back to the database if Redis is down.",
      "Guest quota: an atomic RETURNING update plus a fixed-expiry cookie.",
      "Schema: managed only through Flyway migrations.",
    ],
    challenges: [
      "Ten threads creating the same custom alias at once: exactly one succeeds.",
      "Detecting refresh-token reuse and revoking the whole token family.",
      "Keeping redirects working when Redis is paused or the click queue is full.",
    ],
    implementation: [
      "Modular monolith on Spring Boot 3.3 with Spring Security and JWT.",
      "React, Vite, Tailwind and React Query on the frontend.",
      "Docker Compose for local and production-style stacks, OpenAPI docs and a Postman collection.",
      "117 automated tests: 69 unit and 48 integration against real PostgreSQL and Redis containers.",
    ],
    learnings: [
      "Keep slow work, like click counting, off the request path.",
      "Design for failure first: test what happens when Redis or the queue breaks.",
      "Document trade-offs as you decide them, as in the five written decision records.",
    ],
  },
];

export const TODO_TEXT = TODO;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
