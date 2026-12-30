import { Mail } from "lucide-react";
import { siGithub, siX } from "simple-icons";

// Brand icons: GitHub/X from simple-icons. LinkedIn was removed from that set, so it's a simple stroke glyph.
export default function SocialIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  if (name === "GitHub" || name === "X")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <path d={name === "GitHub" ? siGithub.path : siX.path} />
      </svg>
    );
  if (name === "LinkedIn")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-1.6 1-2.5 2.3-2.5s2.2.9 2.2 2.5V17" />
      </svg>
    );
  return <Mail className={className} aria-hidden />;
}
