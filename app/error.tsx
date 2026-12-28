"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("VA Web Studio route error:", error);
  }, [error]);

  return (
    <section className="page-error" role="alert">
      <div className="container narrow">
        <span className="eyebrow">Something went wrong</span>
        <h1>This page did not load as expected.</h1>
        <p>The problem has been recorded for troubleshooting. You can try the page again or return to the homepage.</p>
        {error.digest && <small className="mono">Reference {error.digest}</small>}
        <div className="page-error__actions">
          <button type="button" className="button button--primary" onClick={() => reset()}>Try again ↻</button>
          <Link className="button button--outline" href="/">Return home ↗</Link>
        </div>
      </div>
    </section>
  );
}