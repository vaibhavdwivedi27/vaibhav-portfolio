// Central site config. Edit here; empty strings are hidden in the UI.
export const site = {
  name: "Vaibhav Dwivedi",
  title: "Software Engineer",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description:
    "Backend engineer building scalable microservices, event-driven systems and GenAI platforms with Java, Spring Boot and Python.",
  location: "Mumbai, India",
  company: "Reliance Jio",
  // Empty = not shown.
  email: "vaibhavdwivedi2710@gmail.com",
  social: {
    github: "https://github.com/vaibhavdwivedi27",
    linkedin: "https://www.linkedin.com/in/vaibhavdwivedi2710/",
    x: "https://x.com/vaibhavdotcom",
  },
  // Repos to show on /projects as "owner/name". Empty = section hidden.
  githubRepos: [] as string[],
  resumePdf: "/resume/vaibhav-dwivedi-resume.pdf", // drop the file in public/resume/
};

// Blog is inserted by Header between Projects and Resume.
export const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
export const blogNav = { href: "/blogs", label: "Blogs" };

export function socialLinks() {
  const s = site.social;
  return [
    { label: "GitHub", href: s.github },
    { label: "LinkedIn", href: s.linkedin },
    { label: "X", href: s.x },
    { label: "Email", href: site.email ? `mailto:${site.email}` : "" },
  ].filter((l) => l.href);
}
