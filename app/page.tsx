import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { services, processSteps, portfolioProject, faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <div className="eyebrow eyebrow--amber"><span className="status-dot" /> Independent development · Virtual aviation</div>
            <h1>Your airline deserves more than just a <em>website.</em></h1>
            <p className="hero__lead">Custom websites and complete digital platforms, designed around the way your virtual airline works.</p>
            <div className="hero__actions">
              <Link className="button button--amber" href="/request">Start a project <span aria-hidden="true">↗</span></Link>
              <Link className="text-link text-link--light" href="/work">Explore selected work <span aria-hidden="true">→</span></Link>
            </div>
            <div className="hero__meta">
              <span>01 — Design</span><span>02 — Development</span><span>03 — Delivery</span>
            </div>
          </div>
          <div className="hero__visual">
            <Image
              src="https://images.unsplash.com/photo-1690702891178-7e423fad5995?auto=format&fit=crop&w=1800&q=85"
              alt="Aircraft wing in flight above a wide layer of clouds."
              fill
              priority
              sizes="(max-width: 900px) 100vw, 52vw"
            />
            <div className="hero__image-shade" />
            <div className="hero__image-caption">
              <span className="mono">BUILT FOR VIRTUAL AVIATION</span>
              <strong>From a clear first impression to the systems behind it.</strong>
            </div>
            <div className="hero__image-index mono">VA / 001</div>
          </div>
        </div>
        <div className="hero__bottom container">
          <span>Independent web developer</span>
          <span>Founder of Echo Air Group</span>
          <span>Working with virtual airlines worldwide</span>
        </div>
      </section>

      <section className="section section--intro">
        <div className="container intro-grid">
          <div className="intro-index mono">A different kind<br />of VA website.</div>
          <div>
            <p className="intro-statement">A virtual airline is more than a name and a fleet list. Its website should give pilots a reason to join — and give the people running it the tools to keep everything moving.</p>
            <p className="body-copy intro-support">I design and develop the public-facing experience and the practical systems behind it. Every project starts with your airline, not a pre-made template.</p>
            <Link href="/about" className="text-link">A little about the developer <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHeading eyebrow="What I build" title="The whole platform, not just the front page." text="A project can start with a clean airline website or grow into a connected platform with private pilot areas, operations tools and a database behind it." />
          <div className="service-preview-grid">
            {services.slice(0, 3).map((service) => (
              <article className="service-preview" key={service.number}>
                <span className="card-number mono">{service.number} / 03</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href="/services" className="card-link">Explore this service <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link href="/services" className="button button--outline">See everything I build <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--work">
        <div className="container">
          <div className="work-feature">
            <div className="work-feature__visual">
              <a className="portfolio-real-image" href={portfolioProject.url} target="_blank" rel="noreferrer" aria-label="Open the live Echo Air Group website">
                <Image
                  src="https://echoairgroup.github.io/assets/homepage/hero-aircraft.jpg"
                  alt="Aircraft photography used on the live Echo Air Group website."
                  fill
                  sizes="(max-width: 800px) 100vw, 55vw"
                  unoptimized
                />
                <span className="portfolio-real-image__label mono">ECHO AIR GROUP · LIVE PROJECT</span>
                <span className="portfolio-real-image__arrow" aria-hidden="true">↗</span>
              </a>
              <span className="work-feature__caption mono">IMAGE FROM THE LIVE WEBSITE / 001</span>
            </div>
            <div className="work-feature__copy">
              <span className="eyebrow">Selected work · 01</span>
              <h2>{portfolioProject.name}</h2>
              <p className="lead-copy">{portfolioProject.description}</p>
              <p className="body-copy">{portfolioProject.details}</p>
              <div className="tag-row"><span>Virtual airline</span><span>Website</span><span>Custom tools</span></div>
              <div className="work-feature__actions">
                <Link className="button button--primary" href="/work/echo-air-group">View case study <span aria-hidden="true">↗</span></Link>
                <a className="text-link" href={portfolioProject.url} target="_blank" rel="noreferrer">Visit live website <span aria-hidden="true">↗</span></a>
              </div>
              <p className="small-note">This is my own airline project, not a client commission.</p>
            </div>
          </div>
          <div className="section-action">
            <Link href="/work" className="text-link">View the work archive <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>


      <section className="section section--paper concept-intro">
        <div className="container concept-intro__inner">
          <div>
            <span className="eyebrow">A second perspective · Arclight</span>
            <h2>See what a complete airline identity can become.</h2>
            <p>Arclight Virtual Airways is a separately built fictional concept. Explore its full website, then try the interactive platform preview to see how pilot and operations interfaces can work.</p>
            <div className="concept-intro__actions">
              <Link className="button button--outline" href="/work/arclight">Explore the concept <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/platform-preview">Try the platform preview <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="concept-intro__mark" aria-hidden="true"><span>ALV</span><small>DESIGN STUDY / 02</small><i>✳</i></div>
        </div>
      </section>
\n      <section className="section section--navy">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="A clear route from idea to launch." text="No vague promises or surprise scope. We begin with your requirements, agree what is being built, then work through design, development and testing." dark />
          <div className="process-preview">
            {processSteps.slice(0, 4).map((step) => (
              <article className="process-preview__item" key={step.number}>
                <span className="mono">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="section-action section-action--left">
            <Link href="/process" className="text-link text-link--light">Read about the process <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container about-strip">
          <div className="about-strip__mark" aria-hidden="true"><span>VA</span><i /></div>
          <div className="about-strip__copy">
            <span className="eyebrow">The person behind the studio</span>
            <h2>Built by someone who knows the virtual airline world.</h2>
            <p>I’m Christian, an independent web developer and the founder of Echo Air Group. Building my own airline website gave me a practical understanding of what VA owners need — and what a good platform has to do behind the scenes.</p>
            <Link href="/about" className="text-link">Meet the developer <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--faq">
        <div className="container faq-preview">
          <div>
            <span className="eyebrow">A few useful answers</span>
            <h2>Before we get started.</h2>
            <p className="body-copy">Every airline is different. Here are some of the questions that come up most often.</p>
            <Link href="/faq" className="text-link">All questions and answers <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 4).map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-cta__inner">
          <span className="eyebrow eyebrow--amber">Have an idea for your airline?</span>
          <h2>Let's give it a proper place to <em>take off.</em></h2>
          <p>Tell me what you are building. The project request will help turn your idea into a clear development brief.</p>
          <Link className="button button--amber" href="/request">Start your project request <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}