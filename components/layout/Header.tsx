import Link from "next/link";
import { site, nav, blogNav } from "@/content/site";
import Nav from "../navigation/Nav";

export default function Header() {
  const items = [...nav.slice(0, 2), blogNav, ...nav.slice(2)];
  return (
    <header className="site-header sticky top-0 z-10 bg-bg/90 backdrop-blur-sm border-b border-transparent">
      <nav aria-label="Main" className="max-w-[760px] w-full mx-auto px-5 py-4 flex items-center justify-between flex-wrap text-sm">
        <Link href="/" aria-label={`${site.name}, home`} className="font-semibold tracking-tight py-3 -my-1 hover:text-accent transition-colors">{site.name}</Link>
        <Nav items={items} />
      </nav>
    </header>
  );
}
