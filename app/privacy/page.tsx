import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How VA Web Studio handles project enquiry information.",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero--compact">
        <div className="container">
          <span className="eyebrow">Privacy notice</span>
          <h1>Your project information should be handled <em>with care.</em></h1>
          <p>This notice explains what the project request collects and how that information is intended to be used.</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container legal-copy">
          <p className="small-note">Last updated: 29 December 2026. This notice must be reviewed and completed with the operator's final contact details and hosting-region information before the site is opened to public submissions.</p>
          <h2>1. Who operates this website?</h2>
          <p>VA Web Studio is an independent web-development practice operated by the developer introduced on the About page. The operator is responsible for the project information submitted through this website.</p>
          <h2>2. What information is collected?</h2>
          <p>When you submit a project request, the site may collect your name, email address, Discord contact details, airline information, current website and systems, requested pages and features, design preferences, budget and timeline information, message text, and files you choose to attach.</p>\n          <p>The request wizard also offers an optional “Remember progress in this tab” setting. When you enable it, text answers are stored in the current browser tab using session storage so that a reload in the same tab can restore the draft. The draft is not sent to VA Web Studio until you submit the form. Attachments are not stored in that draft and must be selected again after a reload. You can turn the setting off to clear the saved draft from the tab.</p>
          <h2>3. Why is it used?</h2>
          <p>The information is used to review your enquiry, assess the requested work, contact you about the project, prepare a project brief and — only if the project is separately agreed — plan the development work. Information is not used to invent portfolio examples or publish client material without permission.</p>
          <h2>4. Where is it stored?</h2>
          <p>When configured, enquiry data is stored in a Supabase-hosted PostgreSQL database. Attachments are stored in a private Supabase Storage bucket. The operator must choose and document the project's hosting region and review the provider's applicable data-processing terms before accepting real enquiries.</p>
          <h2>5. Who can access it?</h2>
          <p>Project requests are not publicly readable. Access is limited to the authorised site administrator and service providers required to run the application. Attachments are private and are exposed to the administrator only through short-lived download links.</p>
          <h2>6. How long is it kept?</h2>
          <p>Enquiries that do not become projects should be reviewed for deletion within 12 months of the last meaningful contact. Information needed for an active project may be kept for the duration of the work and any legally required record-keeping period. The final retention schedule must be configured by the operator.</p>
          <h2>7. Your choices and rights</h2>
          <p>Depending on applicable privacy law, you may be able to request access, correction, deletion, restriction or a copy of your personal information, or object to certain processing. You can also choose not to submit information, although that may prevent a project request from being reviewed.</p>
          <h2>8. Security</h2>
          <p>The application is designed to use server-side validation, authenticated administrator access, database Row Level Security and private file storage. No online system can guarantee absolute security. The operator must keep credentials private and maintain the deployed application and its providers.</p>
          <h2>9. Contact about privacy</h2>
          <p>For a privacy question or data request, use the Contact page and include the project reference if you have one. Before public launch, the operator should add a dedicated contact email and complete any required legal operator details here.</p>
          <h2>10. Changes</h2>
          <p>This notice may be updated when the application, providers or data-handling practices change. The latest version will be published on this page.</p>
          <div className="legal-callout"><strong>Before accepting live requests</strong><p>The operator must complete the privacy contact, hosting region, retention settings and any required business/legal information. This draft is not a substitute for checking the applicable requirements for the actual service.</p><Link href="/contact" className="text-link">Contact page <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>
    </div>
  );
}