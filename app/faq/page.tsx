import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about custom virtual airline websites, features, integrations, pricing and project requests.",
};

export default function FaqPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Frequently asked questions</span>
          <h1>A few things worth <em>knowing first.</em></h1>
          <p>If something is not covered here, include it in your project request and I can review it with the rest of your requirements.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container faq-page-layout">
          <aside><span className="mono">VA WEB STUDIO / FAQ</span><p>Clear expectations make better projects. The details of each project are always agreed individually.</p><Link className="text-link" href="/request">Ask about your project <span aria-hidden="true">↗</span></Link></aside>
          <div className="faq-list faq-list--large">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question}>
                <summary><span className="faq-number mono">{String(index + 1).padStart(2, "0")}</span>{faq.question}<span className="faq-toggle" aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}