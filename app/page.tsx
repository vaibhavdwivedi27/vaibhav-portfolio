import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import Section from "@/components/shared/Section";
import ProjectRow from "@/components/projects/ProjectRow";
import SocialIcon from "@/components/shared/SocialIcon";
import PostRow from "@/components/blog/PostRow";
import { site, socialLinks } from "@/content/site";
import { projects } from "@/content/projects";
import { aboutPreview, personal } from "@/content/about";
import { nowSummary } from "@/content/now";
import { job } from "@/content/experience";
import { getPosts, plannedTopics } from "@/lib/mdx/posts";

// One style for every hero action.
const btn = "inline-flex items-center justify-center gap-2 h-[42px] border border-line rounded hover:border-fg transition-colors";

export default function Home() {
  const posts = getPosts().slice(0, 5);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: job.role,
    worksFor: { "@type": "Organization", name: site.company },
    url: site.url,
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="pt-8 sm:pt-14 pb-12">
        <div className="flex items-center justify-between gap-5 sm:gap-8">
          <div>
            <h1 className="text-[clamp(2rem,7vw,3.25rem)] leading-[1.1] font-semibold tracking-tight">Hey, I&apos;m Vaibhav!</h1>
            <p className="text-base sm:text-xl mt-3 sm:mt-4 leading-snug">I build scalable backend systems and intelligent, <span className="whitespace-nowrap">AI-powered</span> solutions.</p>
          </div>
          <Image src="/images/avatar.jpg" alt="Portrait of Vaibhav Dwivedi" width={144} height={144} priority
            className="h-16 w-16 min-[360px]:h-20 min-[360px]:w-20 sm:h-36 sm:w-36 shrink-0 rounded-lg border border-line object-cover" />
        </div>
        <p className="text-muted mt-6 max-w-[62ch]">I&apos;m currently working at {site.company}, building scalable backend systems and AI-powered applications. I&apos;m passionate about distributed systems, backend architecture, Generative AI, LLMs and AI agents, with a focus on creating intelligent software that solves real-world problems.</p>
        <p className="mt-4 text-sm text-muted inline-flex items-center gap-1.5 flex-wrap">
          <MapPin className="h-3.5 w-3.5" aria-hidden />{site.location}
        </p>
        <div className="flex flex-wrap items-center gap-2.5 mt-6 text-sm">
          <Link href="/projects" className="inline-flex items-center justify-center h-[42px] px-4 rounded border border-fg bg-fg text-bg font-medium hover:opacity-90 transition-opacity">View projects</Link>
          <a href={site.resumePdf} target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF, opens in a new tab)" className={`${btn} px-4`}>Resume</a>
          <Link href="/contact" className={`${btn} px-4`}>Get in touch</Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-3 text-sm text-muted">
          {socialLinks().filter((l) => l.label !== "Email").map((l) => (
            <a key={l.label} href={l.href} rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 hover:text-fg transition-colors">
              <SocialIcon name={l.label} />{l.label}
            </a>
          ))}
        </div>
      </section>

      <Section num="01" title="Experience">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
          <p className="font-medium">{job.company} <span className="text-muted font-normal">· {job.homeRole}</span></p>
          <p className="text-sm text-muted">{job.period}</p>
        </div>
        <p className="text-muted mt-2">{job.blurb}</p>
        <p className="mt-3"><a href={site.resumePdf} target="_blank" rel="noopener noreferrer" className="link tap">Resume (PDF) →</a></p>
      </Section>
      <Section num="02" title="Projects">
        <ul className="divide-y divide-line -my-4">{projects.map((p, i) => <ProjectRow key={p.slug} p={p} large={i < 2} />)}</ul>
        <p className="mt-6"><Link href="/projects" className="link tap">View all projects →</Link></p>
      </Section>
      <Section num="03" title="Blogs">
        {posts.length ? (
          <ul className="divide-y divide-line -my-3">{posts.map((p) => <PostRow key={p.slug} post={p} />)}</ul>
        ) : (
          <>
            <p className="text-muted">Coming soon. Topics I plan to write about:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted">{plannedTopics.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
          </>
        )}
        <p className="mt-6"><Link href="/blogs" className="link tap">{posts.length ? "All posts →" : "Blogs →"}</Link></p>
      </Section>
      <Section num="04" title="About">
        <p>{aboutPreview}</p>
        <p className="mt-3"><Link href="/about" className="link tap">More about me →</Link></p>
      </Section>
      <Section num="05" title="Now">
        <ul className="space-y-2">{nowSummary.map(([label, items]) => <li key={label}><span className="text-muted">{label}:</span> {items.join(" ")}</li>)}</ul>
        <p className="mt-3"><Link href="/now" className="link tap">/now →</Link></p>
      </Section>
      <Section num="06" title="Outside work">
        <p className="first-letter:uppercase">{personal.join(", ")}.</p>
      </Section>
    </>
  );
}
