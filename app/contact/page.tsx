import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with VA Web Studio about a virtual airline website or development project.",
};

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Have something in <em>mind?</em></h1>
          <p>The best place to start is the project request. It gives me the context to understand your airline, the result you want and the functions you have in mind.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container contact-layout">
          <div className="contact-intro">
            <span className="mono">01 / START A CONVERSATION</span>
            <h2>Tell me what your airline needs.</h2>
            <p>The request takes a little longer than a basic contact form, but it means I can review the important details together rather than asking you to repeat them over several messages.</p>
            <Link className="button button--primary" href="/request">Open the project request <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="contact-note">
            <span className="eyebrow">What to include</span>
            <ul className="feature-list">
              <li><span>↗</span>Your airline name and current website</li>
              <li><span>↗</span>The pages and functions you need</li>
              <li><span>↗</span>Any design references or existing systems</li>
              <li><span>↗</span>Your budget and preferred timeline, if known</li>
            </ul>
            <p className="small-note">Submitting a request does not automatically accept the project. Every enquiry is reviewed first.</p>
          </div>
        </div>
      </section>
    </div>
  );
}