import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__intro">
            <BrandMark light />
            <p>Custom websites and digital platforms for the virtual aviation community.</p>
          </div>
          <div className="site-footer__links">
            <div>
              <span className="footer-label">Explore</span>
              <Link href="/work">Selected work</Link>
              <Link href="/services">What I build</Link>
              <Link href="/process">The process</Link>
            </div>
            <div>
              <span className="footer-label">Get in touch</span>
              <Link href="/about">About the developer</Link>
              <Link href="/faq">Frequently asked questions</Link>
              <Link href="/request">Request a website</Link>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {year} VA Web Studio</span>
          <span>Independent development for virtual aviation.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}