import { site, socialLinks } from "@/content/site";
import SocialIcon from "../shared/SocialIcon";

export default function Footer() {
  return (
    <footer className="max-w-[760px] w-full mx-auto px-5 py-10 mt-16 border-t border-line text-sm text-muted flex flex-wrap justify-between gap-3">
      <p>© {new Date().getFullYear()} {site.name} · <a href="#main" className="link tap">Back to top ↑</a></p>
      <ul className="flex gap-1 -my-3 -mx-3">
        {socialLinks().map((l) => (
          <li key={l.label}><a href={l.href} aria-label={l.label} title={l.label} className="p-3 inline-flex hover:text-fg transition-colors" rel="noopener noreferrer"><SocialIcon name={l.label} className="h-[18px] w-[18px]" /></a></li>
        ))}
      </ul>
    </footer>
  );
}
