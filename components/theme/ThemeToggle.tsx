"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="text-muted hover:text-fg transition-colors p-3 -m-2">
      <Sun className="h-4 w-4 hidden dark-show" aria-hidden />
      <Moon className="h-4 w-4 light-show" aria-hidden />
    </button>
  );
}
