import type { Metadata } from "next";
import Page from "@/components/shared/Page";
import Section from "@/components/shared/Section";
import { aboutBody, educationShort, focusAreas, personal, tech } from "@/content/about";
import SocialIcon from "@/components/shared/SocialIcon";
import { socialLinks } from "@/content/site";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <Page title="About">
      <div className="space-y-4 pb-10">{aboutBody.map((t) => <p key={t}>{t}</p>)}</div>
      <Section title="Focus areas"><ul className="list-disc pl-5">{focusAreas.map((i) => <li key={i}>{i}</li>)}</ul></Section>
      <Section title="Tech I work with">
        <dl className="space-y-1.5">{tech.map(([k, v]) => <div key={k} className="sm:flex gap-4"><dt className="text-muted sm:w-40 shrink-0">{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>
      <Section title="Outside work"><p className="first-letter:uppercase">{personal.join(", ")}.</p></Section>
      <Section title="Education">
        <p>{educationShort}</p>
      </Section>
      {socialLinks().length > 0 && (
        <Section title="Find me"><ul className="flex flex-wrap -ml-2 gap-x-3">{socialLinks().map((l) => <li key={l.label}><a className="inline-flex items-center gap-1.5 py-2.5 px-2 hover:text-accent transition-colors" href={l.href} rel="noopener noreferrer"><SocialIcon name={l.label} />{l.label}</a></li>)}</ul></Section>
      )}
    </Page>
  );
}
