import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { portfolioProject } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selected work",
  description: "A look at websites and digital tools built for the virtual aviation community.",
};

export default function WorkPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Selected work</span>
          <h1>Work built from real <em>flight experience.</em></h1>
          <p>Every project shown here is work I have personally developed. The portfolio will grow as more projects are completed and approved for publication.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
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
              <div className="tag-row"><span>Website</span><span>Virtual aviation</span><span>Custom tools</span></div>
              <Link className="button button--primary" href="/work/echo-air-group">Read the case study <span aria-hidden="true">↗</span></Link>
              <a className="external-inline" href={portfolioProject.url} target="_blank" rel="noreferrer">Open the live project <span aria-hidden="true">↗</span></a>
              <p className="small-note">{portfolioProject.note}</p>
            </div>
          </article>
          <div className="portfolio-note">
            <span className="mono">NEXT PROJECT</span>
            <p>New client work will be added here after delivery and with the airline's permission to share it.</p>
          </div>
        </div>
      </section>
    </div>
  );
}