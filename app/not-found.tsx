import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container narrow">
        <span className="eyebrow">404 · Page not found</span>
        <h1>This page is not on the flight plan.</h1>
        <p>The address may have changed, or the page may no longer be available.</p>
        <Link className="button button--primary" href="/">Return to the homepage <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}