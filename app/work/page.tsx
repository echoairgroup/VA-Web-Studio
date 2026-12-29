import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { conceptProject, portfolioProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selected work",
  description: "Real virtual airline development work and clearly labelled design concepts from VA Web Studio.",
};

export default function WorkPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Selected work</span>
          <h1>Work built from real <em>flight experience.</em></h1>
          <p>Explore a live virtual airline project and an independently built fictional design concept. Each is labelled clearly so you can see what is a real airline and what is a demonstration.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container portfolio-showcase">
          <article className="portfolio-card">
            <div className="portfolio-card__visual portfolio-card__visual--real">
              <a className="portfolio-real-image" href={portfolioProject.url} target="_blank" rel="noreferrer" aria-label="Open the live Echo Air Group website">
                <Image
                  src="https://echoairgroup.github.io/assets/homepage/story-aircraft.jpg"
                  alt="Aircraft photograph from the live Echo Air Group website."
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                  unoptimized
                />
                <span className="portfolio-real-image__label mono">LIVE PROJECT · ECHO AIR GROUP</span>
                <span className="portfolio-real-image__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="portfolio-card__copy">
              <div className="portfolio-card__meta"><span className="eyebrow">{portfolioProject.category}</span><span className="mono">{portfolioProject.year}</span></div>
              <h2>{portfolioProject.name}</h2>
              <p>{portfolioProject.description}</p>
              <p>{portfolioProject.details}</p>
              <div className="tag-row"><span>Live airline</span><span>Website</span><span>Custom tools</span></div>
              <Link className="button button--primary" href="/work/echo-air-group">Read the case study <span aria-hidden="true">↗</span></Link>
              <a className="external-inline" href={portfolioProject.url} target="_blank" rel="noreferrer">Open the live project <span aria-hidden="true">↗</span></a>
              <p className="small-note">{portfolioProject.note}</p>
            </div>
          </article>

          <article className="portfolio-card portfolio-card--concept">
            <div className="portfolio-card__visual portfolio-card__visual--concept" aria-label="Visual preview of the fictional Arclight Virtual Airways website">
              <div className="concept-browser">
                <div className="concept-browser__bar"><span /><span /><span /><small>arclight-virtual-airways.vercel.app</small></div>
                <div className="concept-browser__canvas">
                  <div className="concept-browser__brand"><span>✳</span><strong>ARCLIGHT</strong><small>VIRTUAL AIRWAYS</small></div>
                  <div className="concept-browser__headline">Find your own<br />way to <em>fly.</em></div>
                  <div className="concept-browser__foot"><span>FICTIONAL AIRLINE CONCEPT</span><span>ALV / 001</span></div>
                </div>
                <div className="concept-browser__routes"><span>AMS</span><i /><span>LIS</span><small>ILLUSTRATIVE ROUTE</small></div>
              </div>
              <span className="concept-visual-label mono">INDEPENDENT CONCEPT · ARCLIGHT</span>
            </div>
            <div className="portfolio-card__copy">
              <div className="portfolio-card__meta"><span className="eyebrow">{conceptProject.category}</span><span className="mono">{conceptProject.year}</span></div>
              <h2>{conceptProject.name}</h2>
              <p>{conceptProject.description}</p>
              <p>{conceptProject.details}</p>
              <div className="tag-row"><span>Fictional concept</span><span>Multi-page site</span><span>Responsive design</span></div>
              <Link className="button button--primary" href="/work/arclight">Explore the concept <span aria-hidden="true">↗</span></Link>
              <a className="external-inline" href={conceptProject.url} target="_blank" rel="noreferrer">Open the concept website <span aria-hidden="true">↗</span></a>
              <p className="small-note">{conceptProject.note}</p>
            </div>
          </article>

          <div className="portfolio-note">
            <span className="mono">PORTFOLIO NOTE</span>
            <p>Client work is only added after delivery and with the airline's permission to share it. Fictional concepts are kept separate from live projects.</p>
          </div>
        </div>
      </section>
      <section className="closing-cta closing-cta--small">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">See how a platform can work</span>
          <h2>Explore the interactive <em>platform preview.</em></h2>
          <p>Try a sample pilot dashboard, flight search and operations view. The preview is clearly separated from live airline systems.</p>
          <Link className="button button--amber" href="/platform-preview">Open the platform preview <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
