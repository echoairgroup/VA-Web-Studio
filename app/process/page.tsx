import type { Metadata } from "next";
import Link from "next/link";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Development process",
  description: "How a virtual airline website project moves from initial request to delivery.",
};

export default function ProcessPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The process</span>
          <h1>Good work starts with a <em>clear brief.</em></h1>
          <p>A considered process helps keep the project understandable, gives both sides a chance to check the details and avoids treating a website as a vague list of promises.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container process-page-layout">
          <div className="process-page-intro">
            <span className="mono">FROM ENQUIRY TO HANDOVER</span>
            <h2>Five stages.<br /><em>One agreed direction.</em></h2>
            <p>Submitting a request is the start of a conversation, not an automatic project acceptance. Every project is reviewed before a scope, schedule or price is agreed.</p>
          </div>
          <div className="process-timeline">
            {processSteps.map((step) => (
              <article className="process-timeline__step" key={step.number}>
                <span className="process-timeline__number mono">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--muted">
        <div className="container two-column-note">
          <div><span className="eyebrow">Before development</span><h2>Scope, access and ownership are agreed first.</h2></div>
          <div><p>Before work begins, the project proposal should define what is included, what is not included, who provides content and accounts, how feedback works, and how ownership and handover are handled.</p><p>Third-party costs — such as a domain, hosting, email provider or external API — are identified separately from development work.</p></div>
        </div>
      </section>
      <section className="closing-cta">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Ready when you are</span>
          <h2>Put the first version of your idea <em>into words.</em></h2>
          <Link className="button button--amber" href="/request">Open the project request <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}