"use client";

import Link from "next/link";
import { Children, cloneElement, isValidElement, useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactElement, type ReactNode } from "react";
import { projectRequestSchema, type ProjectRequestPayload } from "@/lib/validation";

const DRAFT_STORAGE_KEY = "va-web-studio:project-request-draft:v1";

const steps = [
  "Airline details",
  "Current setup",
  "Project goals",
  "Visual identity",
  "Website pages",
  "Features",
  "Accounts and roles",
  "Backend and integrations",
  "Files and content",
  "Domain and hosting",
  "Budget and timing",
  "Contact and review",
];

const pageOptions = [
  "Home", "About the airline", "Fleet", "Destinations", "Routes", "Pilot recruitment",
  "Pilot roster", "News", "Events", "Contact", "FAQ", "Careers", "Operations",
];

const featureOptions = [
  "Pilot registration and login", "Pilot profile and dashboard", "Flight booking",
  "Flight logging and reports", "Pilot ranks and progression", "Achievements",
  "Fleet management", "Route management", "Admin dashboard", "Content management",
  "News and announcements", "Events and calendar", "Notifications", "Statistics and analytics",
  "Discord sign-in", "Custom API",
];

const roleOptions = ["Pilot", "Senior pilot", "Staff member", "Operations", "Administrator", "Super administrator"];
const loginOptions = ["Email and password", "Discord", "Google", "Invite-only accounts"];
const integrationOptions = ["SimBrief", "NewSky", "Discord", "Custom aviation API", "Existing VA software", "Other / not sure"];
const simulators = ["Microsoft Flight Simulator 2020", "Microsoft Flight Simulator 2024", "X-Plane 11", "X-Plane 12", "Prepar3D", "Other"];

const initialData: ProjectRequestPayload = {
  airline: { name: "", callsign: "", iata: "", country: "", website: "", discord: "", description: "", simulators: [], communitySize: "" },
  current: { hasWebsite: "", websiteUrl: "", existingSystems: "", keepOrMigrate: "" },
  goals: { projectType: "New website", primaryGoal: "", successDefinition: "", additionalContext: "" },
  brand: { primaryColor: "#111C2B", secondaryColor: "#F3F5F7", accentColor: "#E5A34F", theme: "Both", style: "Modern and clean", typography: "Open to your recommendation", references: "", designNotes: "" },
  pages: ["Home", "About the airline", "Fleet", "Pilot recruitment", "Contact"],
  customPages: "",
  features: [],
  featureDetails: {},
  accounts: { roles: ["Pilot", "Administrator"], registration: "Open registration", accessRules: "", loginMethods: ["Email and password"] },
  backend: { dataToStore: "", integrations: [], integrationDetails: "", syncNeeds: "" },
  assets: { notes: "" },
  hosting: { domainStatus: "Not sure yet", domain: "", hostingStatus: "Not sure yet", providerPreference: "", migrationNotes: "" },
  plan: { budget: "Not sure yet", timeline: "Flexible", deadline: "", support: "Discuss after launch", extraRequirements: "" },
  contact: { name: "", email: "", discord: "", preferredContact: "Email", message: "" },
};

const featurePrompts: Record<string, string> = {
  "Pilot registration and login": "How should pilots join? Should registrations need staff approval? Are there any fields the pilot must complete?",
  "Pilot profile and dashboard": "What should a pilot see after signing in? Which profile details, statistics or quick actions are important?",
  "Flight booking": "Describe the booking flow. Should pilots reserve an aircraft, route or time slot? Are there availability rules?",
  "Flight logging and reports": "How should flights be submitted and reviewed? Which information should a pilot enter and which checks should happen automatically?",
  "Pilot ranks and progression": "How are ranks earned? Are they based on hours, completed flights, staff approval or another rule?",
  "Achievements": "Which activities should unlock achievements? Do you already have achievement names or criteria?",
  "Fleet management": "What information should be stored for each aircraft? Should aircraft availability or registration be managed by staff?",
  "Route management": "How should routes be created and shown? Do you need airport data, route restrictions or a route generator?",
  "Admin dashboard": "Which staff roles need access, and what should each role be able to view or change?",
  "Content management": "Which pages or content should staff be able to update without a code change?",
  "News and announcements": "Who can publish announcements? Should posts have categories, images or publication dates?",
  "Events and calendar": "What kind of events should be scheduled? Should pilots be able to register or see attendance?",
  "Notifications": "Where should notifications appear: inside the website, by email, through Discord or a combination?",
  "Statistics and analytics": "Which statistics matter to your airline? Who should be able to see them?",
  "Discord sign-in": "Do you want Discord only as a login method, or should the website also connect to your server and roles?",
  "Custom API": "What should the API connect to, and do you have documentation or an example of the service?",
};

function Field({ label, hint, children, required = false, group = false }: { label: string; hint?: string; children: ReactNode; required?: boolean; group?: boolean }) {
  const id = useId();
  const enhancedChildren = group
    ? children
    : Children.map(children, (child) =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ id?: string }>, { id })
          : child,
      );

  return (
    <div className="form-field" role={group ? "group" : undefined} aria-labelledby={group ? id : undefined}>
      {group ? (
        <span id={id} className="form-field__label">{label}{required && <span className="required-mark"> *</span>}</span>
      ) : (
        <label htmlFor={id}>{label}{required && <span className="required-mark"> *</span>}</label>
      )}
      {enhancedChildren}
      {hint && <small>{hint}</small>}
    </div>
  );
}

function TextInput({ id, value, onChange, placeholder, type = "text", maxLength }: { id?: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string; maxLength?: number }) {
  return <input id={id} type={type} value={value} maxLength={maxLength} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />;
}

function TextArea({ id, value, onChange, placeholder, rows = 4 }: { id?: string; value: string; onChange: (value: string) => void; placeholder?: string; rows?: number }) {
  return <textarea id={id} value={value} rows={rows} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />;
}

function SelectInput({ id, value, onChange, options }: { id?: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option} value={option === "Choose a main goal" ? "" : option}>{option}</option>)}</select>;
}

function CheckGrid({ options, selected, onChange }: { options: string[]; selected: string[]; onChange: (value: string[]) => void }) {
  return (
    <div className="check-grid">
      {options.map((option) => {
        const checked = selected.includes(option);
        return (
          <label className={"check-card" + (checked ? " check-card--selected" : "")} key={option}>
            <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked ? [...selected, option] : selected.filter((item) => item !== option))} />
            <span className="check-card__box" aria-hidden="true">{checked ? "✓" : ""}</span>
            <span>{option}</span>
          </label>
        );
      })}
    </div>
  );
}

function RadioGrid({ options, value, onChange }: { options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="radio-grid">
      {options.map((option) => (
        <label className={"radio-card" + (value === option ? " radio-card--selected" : "")} key={option}>
          <input type="radio" name="single-choice" checked={value === option} onChange={() => onChange(option)} />
          <span className="radio-card__dot" aria-hidden="true" />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

function humaniseFieldName(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/^./, (character) => character.toUpperCase());
}

function displayAnswer(value: unknown): string {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "None selected";
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    return entries.length
      ? entries.map(([key, item]) => humaniseFieldName(key) + ": " + displayAnswer(item)).join(" · ")
      : "Not provided";
  }
  if (typeof value === "string") return value.trim() || "Not provided";
  if (value === null || value === undefined) return "Not provided";
  return String(value);
}

export function RequestWizard() {
  const [data, setData] = useState<ProjectRequestPayload>(initialData);
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ code: string; emailStatus: string; attachmentsSaved: boolean } | null>(null);
  const [rememberDraft, setRememberDraft] = useState(false);
  const [draftStatus, setDraftStatus] = useState("");
  const draftRestoreHandled = useRef(false);

  useEffect(() => {
    if (!rememberDraft) return;

    try {
      if (!draftRestoreHandled.current) {
        draftRestoreHandled.current = true;
        const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as { version?: number; step?: number; data?: unknown };
          const validated = parsed.version === 1 ? projectRequestSchema.safeParse(parsed.data) : null;
          if (validated?.success) {
            setData(validated.data);
            setStep(Number.isInteger(parsed.step) ? Math.min(Math.max(parsed.step as number, 0), steps.length - 1) : 0);
            setDraftStatus("Your saved draft was restored in this browser tab.");
            return;
          }
          sessionStorage.removeItem(DRAFT_STORAGE_KEY);
        }
      }

      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ version: 1, step, data }));
      setDraftStatus("Draft saved in this browser tab.");
    } catch {
      setDraftStatus("Browser tab storage is unavailable. Your progress will remain only while this page stays open.");
    }
  }, [rememberDraft, data, step]);

  function handleRememberDraft(enabled: boolean) {
    if (!enabled) {
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Storage may be disabled by the browser.
      }
      draftRestoreHandled.current = false;
      setDraftStatus("The saved draft was cleared from this browser tab.");
    } else {
      draftRestoreHandled.current = false;
    }
    setRememberDraft(enabled);
  }

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  type EditableSection = "airline" | "current" | "goals" | "brand" | "accounts" | "backend" | "assets" | "hosting" | "plan" | "contact";

  function update<K extends EditableSection>(section: K, field: keyof ProjectRequestPayload[K], value: unknown) {
    setData((current) => {
      const sectionState = current[section] as Record<string, unknown>;
      return {
        ...current,
        [section]: { ...sectionState, [field]: value },
      } as ProjectRequestPayload;
    });
  }

  function validateStep() {
    if (step === 0) {
      if (data.airline.name.trim().length < 2) return "Add your airline name to continue.";
      if (data.airline.callsign.trim().length < 2) return "Add your airline callsign to continue.";
    }
    if (step === 11) {
      if (data.contact.name.trim().length < 2) return "Add your name so I know who to reply to.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.email)) return "Enter a valid email address.";
      if (!privacyAccepted) return "Please confirm that you have read the privacy notice.";
    }
    return "";
  }

  function goNext() {
    const validationMessage = validateStep();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    if (selected.some((file) => !allowed.includes(file.type))) {
      setError("Only JPG, PNG, WebP and PDF files are accepted.");
      event.target.value = "";
      return;
    }
    if (selected.length > 6) {
      setError("You can attach up to 6 files.");
      event.target.value = "";
      return;
    }
    if (selected.reduce((sum, file) => sum + file.size, 0) > 4 * 1024 * 1024) {
      setError("The combined file size must stay under 4 MB.");
      event.target.value = "";
      return;
    }
    setError("");
    setFiles(selected);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationMessage = validateStep();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setSubmitting(true);
    setError("");
    setNotice("");

    const formData = new FormData();
    formData.set("payload", JSON.stringify(data));
    formData.set("company_website", honeypot);
    files.forEach((file) => formData.append("files", file));

    try {
      const response = await fetch("/api/requests", { method: "POST", body: formData });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The request could not be submitted. Please try again.");
      }

      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // The submitted request is already confirmed; draft cleanup is best-effort.
      }
      setRememberDraft(false);
      setSuccess({
        code: result.requestCode || "Received",
        emailStatus: result.emailStatus || "not_configured",
        attachmentsSaved: result.attachmentsSaved !== false,
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="request-success">
        <span className="success-check" aria-hidden="true">✓</span>
        <span className="eyebrow">Request received</span>
        <h2>Thank you. I have your project details.</h2>
        <p>Your enquiry has been saved for review. Submitting a request does not automatically mean the project has been accepted.</p>
        <div className="request-reference"><span className="mono">YOUR REFERENCE</span><strong>{success.code}</strong></div>
        {success.emailStatus === "sent" ? (
          <p className="success-note">An email confirmation has been sent to the address you supplied.</p>
        ) : success.emailStatus === "failed" ? (
          <p className="success-note">Your enquiry is saved, but the email notification could not be sent. Keep the reference above for your records.</p>
        ) : (
          <p className="success-note">Email confirmations are not enabled yet. Keep the reference above for your records.</p>
        )}
        {!success.attachmentsSaved && <p className="form-error">The request was saved, but the attachments did not finish uploading. The project can still be reviewed; files may need to be supplied separately.</p>}
        <Link className="button button--primary" href="/">Return to the website <span aria-hidden="true">↗</span></Link>
      </div>
    );
  }

  return (
    <form className="request-wizard" onSubmit={handleSubmit}>
      <div className="wizard-sidebar">
        <div className="wizard-sidebar__top">
          <span className="mono">PROJECT REQUEST</span>
          <strong>Tell me about your airline.</strong>
          <p>Complete the steps you can. The form is designed to capture both the creative direction and the practical requirements.</p>
        </div>
        <ol className="wizard-steps">
          {steps.map((label, index) => (
            <li className={(index === step ? "is-current" : "") + (index < step ? " is-complete" : "")} key={label}>
              <span>{index < step ? "✓" : String(index + 1).padStart(2, "0")}</span>
              <strong>{label}</strong>
            </li>
          ))}
        </ol>
        <div className="wizard-sidebar__foot">
          <span className="mono">PRIVATE PROJECT ENQUIRY</span>
          <small>Your answers are used to review the project and prepare a development brief.</small>
          <label className="draft-save-option">
            <input type="checkbox" checked={rememberDraft} onChange={(event) => handleRememberDraft(event.target.checked)} />
            <span><strong>Remember progress in this tab</strong><small>Optional. When enabled, text answers are kept in this browser tab only. They are not sent until you submit. Attachments must be selected again after a reload.</small></span>
          </label>
          {draftStatus && <small className="draft-save-status" role="status">{draftStatus}</small>}
        </div>
      </div>

      <div className="wizard-main">
        <div className="wizard-progress-mobile">
          <div className="wizard-progress-mobile__label"><span>Step {step + 1} of {steps.length}</span><strong>{steps[step]}</strong></div>
          <div className="progress-track"><span style={{ width: progress + "%" }} /></div>
        </div>

        <div className="wizard-heading">
          <span className="eyebrow">Step {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
          <h2>{[
            "First, the airline.",
            "What is already in place?",
            "What should the new website achieve?",
            "Give me a feel for your brand.",
            "Which pages should be included?",
            "Choose the functions you need.",
            "Who should be able to use the platform?",
            "What needs to happen behind the scenes?",
            "Share the material you already have.",
            "Where should the website live?",
            "Let's talk about scope and timing.",
            "How can I get back to you?",
          ][step]}</h2>
          <p>{[
            "A few basics help put the project in context.",
            "This helps me understand whether the work is a new build, a redesign or a migration.",
            "Choose the direction that best describes the work. You can add detail below.",
            "You can provide exact colours or leave the design direction open for discussion.",
            "Select the pages you know you need. Extra pages can be described separately.",
            "Choose the functions that would be useful to your airline. Detailed follow-up questions appear for selected features.",
            "Tell me about the types of users and the access rules you expect.",
            "List the data and external services the platform should work with. Unknown technical details are fine.",
            "Logos, brand guides, fleet images and existing documents can help with planning.",
            "It is fine if you have not chosen a domain or hosting provider yet.",
            "An approximate budget and a flexible timeline are useful starting points.",
            "Check the summary, add your contact details and send the request for review.",
          ][step]}</p>
        </div>

        <div className="wizard-fields">
          {step === 0 && (
            <>
              <div className="field-grid field-grid--two">
                <Field label="Airline name" required><TextInput value={data.airline.name} onChange={(v) => update("airline", "name", v)} placeholder="e.g. Northstar Virtual" /></Field>
                <Field label="ICAO callsign" required hint="Usually 3 or 4 letters."><TextInput value={data.airline.callsign} onChange={(v) => update("airline", "callsign", v.toUpperCase())} placeholder="e.g. NSV" maxLength={6} /></Field>
                <Field label="IATA code" hint="Optional."><TextInput value={data.airline.iata ?? ""} onChange={(v) => update("airline", "iata", v.toUpperCase())} placeholder="e.g. NS" maxLength={3} /></Field>
                <Field label="Country or region"><TextInput value={data.airline.country} onChange={(v) => update("airline", "country", v)} placeholder="e.g. United Kingdom" /></Field>
                <Field label="Current website" hint="Leave blank if you do not have one yet."><TextInput value={data.airline.website} onChange={(v) => update("airline", "website", v)} placeholder="https://" /></Field>
                <Field label="Discord server invite" hint="Optional."><TextInput value={data.airline.discord} onChange={(v) => update("airline", "discord", v)} placeholder="https://discord.gg/..." /></Field>
              </div>
              <Field label="Which simulators do you support?" group><CheckGrid options={simulators} selected={data.airline.simulators} onChange={(v) => update("airline", "simulators", v)} /></Field>
              <div className="field-grid field-grid--two">
                <Field label="Approximate pilot community size"><SelectInput value={data.airline.communitySize} onChange={(v) => update("airline", "communitySize", v)} options={["Not sure yet", "1–25 pilots", "26–75 pilots", "76–150 pilots", "151–300 pilots", "300+ pilots"]} /></Field>
              </div>
              <Field label="Tell me about your airline"><TextArea value={data.airline.description} onChange={(v) => update("airline", "description", v)} placeholder="What kind of airline is it? Where do you fly? What makes your community different?" /></Field>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Does your airline already have a website?" group><RadioGrid options={["yes", "no", "in-progress"]} value={data.current.hasWebsite} onChange={(v) => update("current", "hasWebsite", v)} /></Field>
              {data.current.hasWebsite === "yes" && <Field label="Current website address"><TextInput value={data.current.websiteUrl} onChange={(v) => update("current", "websiteUrl", v)} placeholder="https://" /></Field>}
              <Field label="Which systems or services do you already use?" hint="For example: a pilot portal, VA software, database, Discord bot or flight logging service."><TextArea value={data.current.existingSystems} onChange={(v) => update("current", "existingSystems", v)} /></Field>
              <Field label="What should be kept, replaced or moved across?"><TextArea value={data.current.keepOrMigrate} onChange={(v) => update("current", "keepOrMigrate", v)} placeholder="Existing accounts, pilot records, routes, articles, domain, design elements..." /></Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field label="What kind of project is this?" group><RadioGrid options={["New website", "Complete redesign", "Expand an existing website", "Full website and operations platform", "Specific custom feature"]} value={data.goals.projectType} onChange={(v) => update("goals", "projectType", v)} /></Field>
              <Field label="What is the main thing you want to improve?"><SelectInput value={data.goals.primaryGoal} onChange={(v) => update("goals", "primaryGoal", v)} options={["Choose a main goal", "Launch the airline professionally", "Attract and recruit more pilots", "Make information easier to find", "Bring website and operations together", "Replace outdated tools", "Add features the current website cannot support", "Other / not sure"]} /></Field>
              <Field label="What would make this project a success?"><TextArea value={data.goals.successDefinition} onChange={(v) => update("goals", "successDefinition", v)} placeholder="Describe the result you would like your pilots and staff to experience." /></Field>
              <Field label="Anything else about the project goal?"><TextArea value={data.goals.additionalContext} onChange={(v) => update("goals", "additionalContext", v)} /></Field>
            </>
          )}

          {step === 3 && (
            <>
              <div className="field-grid field-grid--three">
                <Field label="Primary colour" group><div className="colour-input"><input aria-label="Primary colour" type="color" value={data.brand.primaryColor} onChange={(e) => update("brand", "primaryColor", e.target.value)} /><span>{data.brand.primaryColor}</span></div></Field>
                <Field label="Secondary colour" group><div className="colour-input"><input aria-label="Secondary colour" type="color" value={data.brand.secondaryColor} onChange={(e) => update("brand", "secondaryColor", e.target.value)} /><span>{data.brand.secondaryColor}</span></div></Field>
                <Field label="Accent colour" group><div className="colour-input"><input aria-label="Accent colour" type="color" value={data.brand.accentColor} onChange={(e) => update("brand", "accentColor", e.target.value)} /><span>{data.brand.accentColor}</span></div></Field>
              </div>
              <div className="field-grid field-grid--two">
                <Field label="Preferred theme"><SelectInput value={data.brand.theme} onChange={(v) => update("brand", "theme", v)} options={["Both", "Dark", "Light", "No preference"]} /></Field>
                <Field label="Design direction"><SelectInput value={data.brand.style} onChange={(v) => update("brand", "style", v)} options={["Modern and clean", "Corporate airline", "Minimal", "Classic aviation", "Bold and contemporary", "Not sure — recommend a direction"]} /></Field>
                <Field label="Typography preference"><SelectInput value={data.brand.typography} onChange={(v) => update("brand", "typography", v)} options={["Open to your recommendation", "Modern sans-serif", "Classic / editorial", "We have brand fonts"]} /></Field>
              </div>
              <Field label="Reference websites" hint="Share links to websites you like and explain what you like about them."><TextArea value={data.brand.references} onChange={(v) => update("brand", "references", v)} placeholder="Paste links and describe the layout, details or interactions that appeal to you." /></Field>
              <Field label="Other design notes"><TextArea value={data.brand.designNotes} onChange={(v) => update("brand", "designNotes", v)} placeholder="Logo rules, imagery, things to avoid, or anything important about your identity." /></Field>
            </>
          )}

          {step === 4 && (
            <>
              <Field label="Select the pages you would like" group><CheckGrid options={pageOptions} selected={data.pages} onChange={(v) => setData((current) => ({ ...current, pages: v }))} /></Field>
              <Field label="Any other pages or sections?"><TextArea value={data.customPages} onChange={(v) => setData((current) => ({ ...current, customPages: v }))} placeholder="List additional pages and what each one should contain." /></Field>
            </>
          )}

          {step === 5 && (
            <>
              <Field label="Select the features you would like" group><CheckGrid options={featureOptions} selected={data.features} onChange={(v) => setData((current) => ({ ...current, features: v, featureDetails: Object.fromEntries(Object.entries(current.featureDetails).filter(([key]) => v.includes(key))) }))} /></Field>
              {data.features.length > 0 && (
                <div className="conditional-panel">
                  <div className="conditional-panel__heading"><strong>A little more detail</strong><span className="mono">{data.features.length} SELECTED</span></div>
                  {data.features.map((feature) => (
                    <Field key={feature} label={feature} hint={featurePrompts[feature] || "Describe how you would like this feature to work."}>
                      <TextArea rows={3} value={data.featureDetails[feature] ?? ""} onChange={(v) => setData((current) => ({ ...current, featureDetails: { ...current.featureDetails, [feature]: v } }))} placeholder="Describe the behaviour you have in mind..." />
                    </Field>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 6 && (
            <>
              <Field label="Which user roles should exist?" group><CheckGrid options={roleOptions} selected={data.accounts.roles} onChange={(v) => update("accounts", "roles", v)} /></Field>
              <Field label="How should pilot registration work?"><SelectInput value={data.accounts.registration} onChange={(v) => update("accounts", "registration", v)} options={["Open registration", "Staff approval required", "Invite-only", "Not sure yet"]} /></Field>
              <Field label="Which sign-in methods would you like?" group><CheckGrid options={loginOptions} selected={data.accounts.loginMethods} onChange={(v) => update("accounts", "loginMethods", v)} /></Field>
              <Field label="What should each role be allowed to do?"><TextArea value={data.accounts.accessRules} onChange={(v) => update("accounts", "accessRules", v)} placeholder="For example, operations staff can approve flights, while pilots can only manage their own bookings." /></Field>
            </>
          )}

          {step === 7 && (
            <>
              <Field label="Which external services or integrations are relevant?" group><CheckGrid options={integrationOptions} selected={data.backend.integrations} onChange={(v) => update("backend", "integrations", v)} /></Field>
              <Field label="What data should the website store?"><TextArea value={data.backend.dataToStore} onChange={(v) => update("backend", "dataToStore", v)} placeholder="Pilots, aircraft, routes, bookings, flight reports, events, news..." /></Field>
              <Field label="What should each integration do?"><TextArea value={data.backend.integrationDetails} onChange={(v) => update("backend", "integrationDetails", v)} placeholder="Describe the outcome you want. API access and feasibility will be checked separately." /></Field>
              <Field label="Does information need to synchronise automatically?"><TextArea value={data.backend.syncNeeds} onChange={(v) => update("backend", "syncNeeds", v)} placeholder="Which systems should share information, how often and in which direction?" /></Field>
              <p className="form-hint form-hint--block">Please do not enter passwords, API keys, tokens or other secrets in this form. Credentials are arranged securely after the project has been reviewed.</p>
            </>
          )}

          {step === 8 && (
            <>
              <Field label="Attach existing assets" hint="Optional. Up to 6 files, 4 MB combined. JPG, PNG, WebP and PDF are accepted.">
                <input className="file-input" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf" multiple onChange={handleFiles} />
              </Field>
              {files.length > 0 && <div className="selected-files">{files.map((file) => <div key={file.name}><span>{file.name}</span><small>{(file.size / 1024).toFixed(0)} KB</small></div>)}</div>}
              <Field label="What are the files and what should I know about them?"><TextArea value={data.assets.notes} onChange={(v) => update("assets", "notes", v)} placeholder="Logo versions, brand guides, fleet data, existing copy or other material." /></Field>
              <p className="form-hint form-hint--block">Only share files you have permission to provide. Files are stored privately and are not displayed in the public portfolio.</p>
            </>
          )}

          {step === 9 && (
            <>
              <div className="field-grid field-grid--two">
                <Field label="Domain status"><SelectInput value={data.hosting.domainStatus} onChange={(v) => update("hosting", "domainStatus", v)} options={["Not sure yet", "We own a domain", "We need a new domain", "We want to change domains"]} /></Field>
                <Field label="Domain name"><TextInput value={data.hosting.domain} onChange={(v) => update("hosting", "domain", v)} placeholder="e.g. yourairline.com" /></Field>
                <Field label="Hosting status"><SelectInput value={data.hosting.hostingStatus} onChange={(v) => update("hosting", "hostingStatus", v)} options={["Not sure yet", "Already have hosting", "Need hosting", "Need to migrate"]} /></Field>
                <Field label="Hosting provider preference"><TextInput value={data.hosting.providerPreference} onChange={(v) => update("hosting", "providerPreference", v)} placeholder="Optional" /></Field>
              </div>
              <Field label="Existing hosting, database or migration details"><TextArea value={data.hosting.migrationNotes} onChange={(v) => update("hosting", "migrationNotes", v)} placeholder="Mention any restrictions, existing accounts or data that may need to move." /></Field>
              <p className="form-hint form-hint--block">The airline should retain ownership of its own domain and hosting accounts. Any provider costs are discussed separately from development work.</p>
            </>
          )}

          {step === 10 && (
            <>
              <div className="field-grid field-grid--two">
                <Field label="Approximate development budget"><SelectInput value={data.plan.budget} onChange={(v) => update("plan", "budget", v)} options={["Not sure yet", "Community / no development fee requested", "Under €100", "€100–€300", "€300–€600", "€600–€1,000", "€1,000+", "Prefer to discuss"]} /></Field>
                <Field label="Preferred timeline"><SelectInput value={data.plan.timeline} onChange={(v) => update("plan", "timeline", v)} options={["Flexible", "As soon as practical", "Within 1 month", "Within 2–3 months", "Within 6 months", "Specific date"]} /></Field>
                <Field label="Target date, if you have one"><TextInput value={data.plan.deadline} onChange={(v) => update("plan", "deadline", v)} placeholder="e.g. September 2027" /></Field>
                <Field label="Support after launch"><SelectInput value={data.plan.support} onChange={(v) => update("plan", "support", v)} options={["Discuss after launch", "Occasional updates", "Ongoing maintenance", "No ongoing support planned", "Not sure yet"]} /></Field>
              </div>
              <Field label="Any requirements that affect scope or timing?"><TextArea value={data.plan.extraRequirements} onChange={(v) => update("plan", "extraRequirements", v)} placeholder="Hard deadlines, staged launches, team availability, external dependencies..." /></Field>
              <p className="form-hint form-hint--block">The budget is an indication, not a quotation. A project is only accepted after its scope, delivery plan and any costs have been agreed.</p>
            </>
          )}

          {step === 11 && (
            <>
              <div className="field-grid field-grid--two">
                <Field label="Your name" required><TextInput value={data.contact.name} onChange={(v) => update("contact", "name", v)} placeholder="Your name" /></Field>
                <Field label="Email address" required><TextInput type="email" value={data.contact.email} onChange={(v) => update("contact", "email", v)} placeholder="you@example.com" /></Field>
                <Field label="Discord username" hint="Optional."><TextInput value={data.contact.discord} onChange={(v) => update("contact", "discord", v)} placeholder="username" /></Field>
                <Field label="Preferred way to contact you"><SelectInput value={data.contact.preferredContact} onChange={(v) => update("contact", "preferredContact", v)} options={["Email", "Discord", "Either is fine"]} /></Field>
              </div>
              <Field label="Anything else I should know?"><TextArea value={data.contact.message} onChange={(v) => update("contact", "message", v)} placeholder="Add any final context or a question for me." /></Field>
              <div className="review-panel">
                <div className="review-panel__heading"><span className="eyebrow">Final review</span><strong>Check your project at a glance.</strong></div>
                <div className="review-grid">
                  <div><small>Airline</small><strong>{data.airline.name || "Not provided"}</strong><span>{data.airline.callsign || "Callsign not provided"}</span></div>
                  <div><small>Project type</small><strong>{data.goals.projectType}</strong><span>{data.goals.primaryGoal || "Main goal not selected"}</span></div>
                  <div><small>Website pages</small><strong>{data.pages.length} selected</strong><span>{data.pages.slice(0, 4).join(", ")}{data.pages.length > 4 ? "…" : ""}</span></div>
                  <div><small>Features</small><strong>{data.features.length} selected</strong><span>{data.features.slice(0, 3).join(", ")}{data.features.length > 3 ? "…" : ""}</span></div>
                  <div><small>Budget</small><strong>{data.plan.budget}</strong><span>{data.plan.timeline}</span></div>
                  <div><small>Contact</small><strong>{data.contact.name || "Not provided"}</strong><span>{data.contact.email || "Email not provided"}</span></div>
                </div>
                <p className="small-note">The complete answers will be saved in a private project brief for review. You can go back to change anything before sending.</p>
              <details className="review-all">
                <summary>Review all answers <span className="mono">OPEN FULL REVIEW</span></summary>
                <div className="review-all__sections">
                  {Object.entries(data).map(([sectionName, sectionValue]) => {
                    const entries: [string, unknown][] = Array.isArray(sectionValue)
                      ? [[sectionName, sectionValue]]
                      : sectionValue && typeof sectionValue === "object"
                        ? Object.entries(sectionValue as Record<string, unknown>)
                        : [[sectionName, sectionValue]];
                    return (
                      <section key={sectionName}>
                        <h4>{humaniseFieldName(sectionName)}</h4>
                        <dl>
                          {entries.map(([key, value]) => (
                            <div key={key}>
                              <dt>{humaniseFieldName(key)}</dt>
                              <dd>{displayAnswer(value)}</dd>
                            </div>
                          ))}
                        </dl>
                      </section>
                    );
                  })}
                  {files.length > 0 && (
                    <section>
                      <h4>Attachments</h4>
                      <dl>
                        <div><dt>Files selected</dt><dd>{files.map((file) => file.name).join(", ")}</dd></div>
                      </dl>
                    </section>
                  )}
                </div>
              </details>
              </div>
              <label className="privacy-consent">
                <input type="checkbox" checked={privacyAccepted} onChange={(event) => setPrivacyAccepted(event.target.checked)} />
                <span>I have read the <Link href="/privacy" target="_blank">privacy notice</Link> and understand how my project information will be used. *</span>
              </label>
              <div className="honeypot" aria-hidden="true"><label>Company website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} /></label></div>
            </>
          )}
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        {notice && <p className="form-hint" role="status">{notice}</p>}
        <div className="wizard-controls">
          <button type="button" className="button button--quiet" onClick={goBack} disabled={step === 0 || submitting}>← Previous</button>
          <span className="wizard-controls__step mono">{String(step + 1).padStart(2, "0")} / 12</span>
          {step < 11 ? (
            <button type="button" className="button button--primary" onClick={goNext}>Continue <span aria-hidden="true">→</span></button>
          ) : (
            <button type="submit" className="button button--primary" disabled={submitting}>{submitting ? "Sending request…" : "Submit project request"} <span aria-hidden="true">↗</span></button>
          )}
        </div>
        <p className="wizard-footnote">Submitting is an enquiry, not an agreement to start paid work. Scope, pricing, ownership and timing are discussed separately.</p>
      </div>
    </form>
  );
}