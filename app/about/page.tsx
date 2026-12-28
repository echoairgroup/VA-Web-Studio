import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the independent developer behind VA Web Studio and the experience behind the work.",
};

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About the developer</span>
          <h1>Built from the same world <em>you fly in.</em></h1>
          <p>VA Web Studio is an independent development practice created by someone who also runs a virtual airline.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container about-page-grid">
          <div className="about-monogram" aria-hidden="true"><span>VA</span><i /></div>
          <div className="about-page-copy">
            <span className="eyebrow">A personal introduction</span>
            <h2>I'm Christian — web developer and founder of Echo Air Group.</h2>
            <p>I started VA Web Studio to share the website development work I have been doing for my own virtual airline and to help other VA owners build a web presence that fits their community.</p>
            <p>Running Echo Air Group has given me a practical view of the decisions behind a virtual airline website. It is not only about the homepage. There are pilots to welcome, information to organise, aircraft and routes to present, and sometimes custom tools that need to work reliably behind the scenes.</p>
            <p>I want to bring that perspective into each project: understand the airline first, plan the right solution, then design and build it with care.</p>
            <div className="about-facts">
              <div><span className="mono">01</span><strong>Independent</strong><small>One developer, direct communication.</small></div>
              <div><span className="mono">02</span><strong>Specialised</strong><small>Focused on virtual aviation.</small></div>
              <div><span className="mono">03</span><strong>End-to-end</strong><small>Design, frontend and backend.</small></div>
            </div>
            <Link href="/work/echo-air-group" className="text-link">See the project that started it <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="section section--navy">
        <div className="container about-principles">
          <div><span className="eyebrow eyebrow--amber">How I approach the work</span><h2>Useful first.<br /><em>Good-looking too.</em></h2></div>
          <div>
            <p>A polished interface matters, but it is only one part of a successful website. Forms should submit, account permissions should be correct, information should be easy to maintain and integrations should be tested before they are described as finished.</p>
            <p>I prefer clear scope, honest updates and a result that is useful to the people running the airline.</p>
          </div>
        </div>
      </section>
      <section className="closing-cta">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Let's talk about your airline</span>
          <h2>Start with what you <em>want to build.</em></h2>
          <Link className="button button--amber" href="/request">Start a project request <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}