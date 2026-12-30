import type { Metadata } from "next";
import Page from "@/components/shared/Page";
import { now, nowUpdated } from "@/content/now";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Now", alternates: { canonical: "/now" } };

const groups: [string, keyof typeof now][] = [
  ["Currently building", "building"], ["Currently learning", "learning"], ["Exploring", "exploring"],
  ["Reading & research", "reading"], ["Personal interests", "interests"],
];

export default function Now() {
  return (
    <Page title="Now" lead={`What I'm up to. Last updated ${formatDate(nowUpdated)}.`}>
      <dl className="border-t border-line divide-y divide-line">
        {groups.map(([t, k]) => (
          <div key={k} className="py-5 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-muted sm:pt-1">{t}</dt>
            <dd className="mt-1.5 sm:mt-0 space-y-1">{now[k].map((i) => <p key={i}>{i}</p>)}</dd>
          </div>
        ))}
      </dl>
    </Page>
  );
}
