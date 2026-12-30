export default function Section({ title, children, id, num }: { title: string; children: React.ReactNode; id?: string; num?: string }) {
  return (
    <section id={id} className="py-10 border-t border-line first:border-0">
      <h2 className="font-mono text-xs uppercase tracking-wider text-muted mb-5">{num && <span className="mr-2">{num} /</span>}{title}</h2>
      {children}
    </section>
  );
}
