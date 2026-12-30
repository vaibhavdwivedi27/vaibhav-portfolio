"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../theme/ThemeToggle";

type Item = { href: string; label: string };

export default function Nav({ items }: { items: Item[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  function close(returnFocus = false) {
    setOpen(false);
    if (returnFocus) btn.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector("a")?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const click = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menu.current?.contains(t) && !btn.current?.contains(t)) close();
    };
    addEventListener("keydown", key);
    addEventListener("mousedown", click);
    return () => { removeEventListener("keydown", key); removeEventListener("mousedown", click); };
  }, [open]);

  const link = (href: string) => {
    const active = path === href || path.startsWith(href + "/");
    return {
      "aria-current": active ? ("page" as const) : undefined,
      className: `block py-2.5 sm:py-2 transition-colors hover:text-fg ${active ? "text-fg font-medium underline decoration-accent decoration-2 underline-offset-[6px]" : ""}`,
    };
  };
  return (
    <>
      <ul className="hidden sm:flex items-center gap-5 text-muted">
        {items.map((n) => (<li key={n.href}><Link href={n.href} {...link(n.href)}>{n.label}</Link></li>))}
        <li><ThemeToggle /></li>
      </ul>
      <div className="sm:hidden flex items-center gap-1 text-muted">
        <ThemeToggle />
        <button ref={btn} onClick={() => (open ? close() : setOpen(true))} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu" className="p-2.5 -m-1 hover:text-fg">
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>
      {open && (
        <ul ref={menu} id="mobile-menu" className="sm:hidden basis-full border-t border-line mt-3 text-muted">
          {items.map((n) => (<li key={n.href} className="border-b border-line last:border-0"><Link href={n.href} onClick={() => close()} {...link(n.href)}>{n.label}</Link></li>))}
        </ul>
      )}
    </>
  );
}
