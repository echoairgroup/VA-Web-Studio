import type { Metadata } from "next";
import Link from "next/link";
import { conceptProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Arclight Virtual Airways concept",
  description: "An independently built fictional virtual airline website concept by VA Web Studio.",
};

export default function ArclightCaseStudyPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero--compact concept-case-hero">
        <div className="container">
          <Link href="/work" className="back-link">← Back to selected work</Link>
          <span className="eyebrow">Independent design concept · 02</span>
          <h1>{conceptProject.name}<br /><em>A complete fictional airline identity.</em></h1>
          <p>{conceptProject.description}</p>
          <div className="concept-case-actions">
            <a className="button button--primary" href={conceptProject.url} target="_blank" rel="noreferrer">Open the concept website <span aria-hidden="true">↗</span></a>
            <Link className="button button--outline" href="/platform-preview">Try the platform preview <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="concept-disclaimer">FICTIONAL AIRLINE · PORTFOLIO CONCEPT · NO REAL-WORLD FLIGHTS</p>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container case-layout">
          <div className="case-main">
            <span className="eyebrow">01 / The brief</span>
            <h2>Show the full experience, not a single landing page.</h2>
            <p>Arclight was created as a separate example website to demonstrate how a virtual airline can have a recognisable identity across its public pages and pilot-facing interface. The brief was to make it feel like a considered airline brand rather than a generic website template.</p>
            <p>The result is a fictional airline with its own visual language, a complete page structure and small working interactions that let visitors explore the concept.</p>

            <div className="case-panel concept-case-panel">
              <span className="mono">IMPORTANT CONTEXT</span>
              <strong>Arclight Virtual Airways is not a real airline.</strong>
              <p>It does not operate real-world flights, accept real pilot applications or take bookings. Airline details and route examples are illustrative portfolio content.</p>
            </div>

            <span className="eyebrow">02 / What was developed</span>
            <h2>A complete multi-page website concept.</h2>
            <ul className="feature-list">
              {conceptProject.features.map((feature) => <li key={feature}><span>↗</span>{feature}</li>)}
            </ul>

            <span className="eyebrow">03 / Interactive product thinking</span>
            <h2>See how the interface could extend beyond the public website.</h2>
            <p>The separate VA Web Studio platform preview demonstrates common patterns for pilot dashboards, flight discovery and operations workflows. It runs locally in the browser with clearly labelled sample content; it is not connected to Arclight or any live airline system.</p>
            <Link className="text-link" href="/platform-preview">Explore the interactive platform preview <span aria-hidden="true">↗</span></Link>
          </div>

          <aside className="case-aside">
            <span className="mono">CONCEPT DETAILS</span>
            <dl>
              <div><dt>Project</dt><dd>Arclight Virtual Airways</dd></div>
              <div><dt>Relationship</dt><dd>Independent studio concept</dd></div>
              <div><dt>Role</dt><dd>Design and development</dd></div>
              <div><dt>Type</dt><dd>Fictional virtual airline website</dd></div>
              <div><dt>Status</dt><dd>Concept preview</dd></div>
            </dl>
            <a className="button button--outline button--full" href={conceptProject.url} target="_blank" rel="noreferrer">Visit concept website <span aria-hidden="true">↗</span></a>
            <p className="small-note">{conceptProject.note}</p>
          </aside>
        </div>
      </section>

      <section className="closing-cta closing-cta--small">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Have an idea for your airline?</span>
          <h2>Let's build something with its own <em>identity.</em></h2>
          <p>Tell me what your airline needs. The project request helps turn that idea into a practical brief.</p>
          <Link className="button button--amber" href="/request">Start a project request <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
