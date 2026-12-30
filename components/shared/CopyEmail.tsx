"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button onClick={async () => { try { await navigator.clipboard.writeText(email); setDone(true); setTimeout(() => setDone(false), 1500); } catch {} }}
      className="inline-flex items-center gap-1.5 py-2.5 -my-2.5 text-sm text-muted hover:text-fg transition-colors" aria-live="polite">
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}{done ? "Copied" : "Copy email"}
    </button>
  );
}
