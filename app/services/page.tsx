import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "What I build",
  description: "Website design, pilot platforms, operations systems, backend development and integrations for virtual airlines.",
};

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">What I build</span>
          <h1>One airline. A platform shaped around <em>its needs.</em></h1>
          <p>Some airlines need a strong public website. Others need a connected system for pilots, bookings and operations. The work is scoped around what your airline actually needs.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container">
          <SectionHeading eyebrow="Development capabilities" title="From the first page to the database behind it." text="The options below are building blocks, not fixed packages. We agree what is suitable for your airline after reviewing the project." />
          <div className="services-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <span className="service-row__number mono">{service.number}</span>
                <div className="service-row__main">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                </div>
                <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="service-disclaimer">
            <strong>About integrations and external services</strong>
            <p>Integrations are only included after their current API, access requirements, terms and technical limits have been checked. A name in this list is a possible area of work, not a promise that every third-party service supports every feature.</p>
          </div>
        </div>
      </section>
      <section className="closing-cta">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Not sure what you need yet?</span>
          <h2>Start with the idea. We can define the <em>scope together.</em></h2>
          <p>The request form helps organise your requirements, even when some technical details are still undecided.</p>
          <Link className="button button--amber" href="/request">Describe your project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}