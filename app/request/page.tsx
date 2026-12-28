import type { Metadata } from "next";
import { RequestWizard } from "@/components/request-wizard";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell VA Web Studio about your virtual airline and the website or platform you want to build.",
};

export default function RequestPage() {
  return (
    <div className="page-shell request-page">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <span className="eyebrow">Project enquiry · 12 steps</span>
          <h1>Let's plan something <em>made for your airline.</em></h1>
          <p>Share the details you already know. You do not need to understand the technical side — describe what you want the website to do and I will review the best way to build it.</p>
        </div>
      </section>
      <section className="section section--paper request-section">
        <div className="container">
          <RequestWizard />
        </div>
      </section>
    </div>
  );
}