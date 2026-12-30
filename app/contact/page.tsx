import type { Metadata } from "next";
import Page from "@/components/shared/Page";
import Section from "@/components/shared/Section";
import CopyEmail from "@/components/shared/CopyEmail";
import ContactForm from "@/components/shared/ContactForm";
import SocialIcon from "@/components/shared/SocialIcon";
import { site, socialLinks } from "@/content/site";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function Contact() {
  const links = socialLinks().filter((l) => l.label !== "Email");
  return (
    <Page title="Contact" lead="The best way to reach me is email.">
      {site.email ? (
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1"><a href={`mailto:${site.email}`} className="link tap">{site.email}</a><CopyEmail email={site.email} /></p>
      ) : <p className="text-muted">Email not configured yet (set it in content/site.ts).</p>}
      {links.length > 0 && <ul className="flex flex-wrap -ml-2 gap-x-3 mt-3 mb-10">{links.map((l) => <li key={l.label}><a className="inline-flex items-center gap-1.5 py-2.5 px-2 hover:text-accent transition-colors" href={l.href} rel="noopener noreferrer"><SocialIcon name={l.label} />{l.label}</a></li>)}</ul>}
      <Section title="Or send a message"><ContactForm /></Section>
    </Page>
  );
}
