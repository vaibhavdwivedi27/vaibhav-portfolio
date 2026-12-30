export default function Page({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <>
      <h1 className="text-[clamp(1.875rem,6vw,2.5rem)] leading-tight font-semibold tracking-tight mt-8">{title}</h1>
      {lead && <p className="text-muted mt-3 text-lg">{lead}</p>}
      <div className="mt-8">{children}</div>
    </>
  );
}
