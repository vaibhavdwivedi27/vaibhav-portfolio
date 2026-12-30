"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (<div className="mt-16"><h1 className="text-2xl font-semibold">Something went wrong.</h1><button onClick={reset} className="link mt-4">Try again</button></div>);
}
