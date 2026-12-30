import Link from "next/link";
export default function NotFound() {
  return (<div className="mt-16"><h1 className="text-3xl font-semibold">404</h1><p className="text-muted mt-2">That page doesn&apos;t exist.</p><p className="mt-4"><Link href="/" className="link">Go home</Link></p></div>);
}
