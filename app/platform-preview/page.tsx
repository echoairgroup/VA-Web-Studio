import type { Metadata } from "next";
import Link from "next/link";
import { PlatformDemo } from "@/components/platform-demo";

export const metadata: Metadata = {
  title: "Interactive platform preview",
  description: "Explore a sample pilot dashboard, flight search and operations interface for a virtual airline platform.",
};

export default function PlatformPreviewPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero--compact platform-preview-hero">
        <div className="container">
          <span className="eyebrow">Interactive product preview</span>
          <h1>See how the platform could <em>work.</em></h1>
          <p>Explore a sample pilot dashboard, flight planner and operations board. Switch between views and try the controls to get a feel for the workflows a custom virtual airline platform can bring together.</p>
          <p className="platform-preview-hero__note">This is an isolated browser demonstration. It is not connected to a live airline, database, booking system or pilot account.</p>
        </div>
      </section>
      <section className="section section--paper platform-preview-section">
        <div className="container">
          <PlatformDemo />
          <div className="platform-preview-next">
            <div>
              <span className="eyebrow">From concept to requirements</span>
              <h2>Every airline needs a different setup.</h2>
              <p>The project request helps identify which pages, permissions, integrations and workflows would actually be useful for your airline.</p>
            </div>
            <div className="platform-preview-next__actions">
              <Link className="button button--primary" href="/request">Describe your project <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/services">See development capabilities <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
