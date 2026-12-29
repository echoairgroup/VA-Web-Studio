import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import styles from "./brand-panel.module.css";
import { portfolioProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Echo Air Group case study",
  description: "An owner-built virtual airline website and operational tools project.",
};

export default function EchoAirGroupCaseStudy() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <Link href="/work" className="back-link">← Back to selected work</Link>
          <span className="eyebrow">Case study · Owner-built project</span>
          <div className={styles.logoPanel}>
            <Image
              className={styles.logo}
              src="/echo-air-group-logo.svg"
              alt="Echo Air Group logo"
              width={520}
              height={120}
              priority
            />
          </div>
          <h1>{portfolioProject.name}<br /><em>My own virtual airline.</em></h1>
          <p>{portfolioProject.description}</p>
          <a className="button button--primary" href={portfolioProject.url} target="_blank" rel="noreferrer">Visit the live website <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container case-layout">
          <div className="case-main">
            <span className="eyebrow">01 / The background</span>
            <h2>A project that started with a real need.</h2>
            <p>{portfolioProject.details}</p>
            <p>Because this is my own Virtual Airline, the requirements are not theoretical. I work with the same questions that other VA owners face: how to present the airline clearly, how to make information easy to find, and how to connect the public website with the tools used behind the scenes.</p>
            <div className="case-panel">
              <span className="mono">PROJECT CONTEXT</span>
              <strong>Built and maintained by the founder of Echo Air Group.</strong>
              <p>This case study describes my own project and is not presented as an external client testimonial or commission.</p>
            </div>
            <span className="eyebrow">02 / Areas of work</span>
            <h2>Website and airline-specific tools.</h2>
            <ul className="feature-list">
              {portfolioProject.features.map((feature) => <li key={feature}><span>↗</span>{feature}</li>)}
            </ul>
            <p className="small-note">The public site changes as the airline develops. Visit the live website to inspect its current pages and availability.</p>
          </div>
          <aside className="case-aside">
            <span className="mono">PROJECT DETAILS</span>
            <dl>
              <div><dt>Project</dt><dd>Echo Air Group</dd></div>
              <div><dt>Relationship</dt><dd>Personal project</dd></div>
              <div><dt>Role</dt><dd>Founder and developer</dd></div>
              <div><dt>Type</dt><dd>Virtual airline website</dd></div>
              <div><dt>Status</dt><dd>Ongoing</dd></div>
            </dl>
            <a className="button button--outline button--full" href={portfolioProject.url} target="_blank" rel="noreferrer">Open live website <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <section className="closing-cta closing-cta--small">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Have a similar project in mind?</span>
          <h2>Let's plan yours.</h2>
          <Link className="button button--amber" href="/request">Start a project request <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}