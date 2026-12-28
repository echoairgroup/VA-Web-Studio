"use client";

import { useState, type FormEvent } from "react";
import type { ProjectRequestPayload } from "@/lib/validation";
import { requestStatusLabels, requestStatuses, type RequestStatus } from "@/lib/status";

type Attachment = { path: string; name: string; type: string; size: number };
type RequestRecord = {
  id: string;
  request_code: string;
  airline_name: string;
  contact_name: string;
  contact_email: string;
  status: RequestStatus;
  budget_range: string | null;
  target_timeline: string | null;
  payload: ProjectRequestPayload;
  attachments: Attachment[];
  created_at: string;
  updated_at: string;
};
type NoteRecord = { id: string; body: string; created_at: string };
type EventRecord = { id: string; event_type: string; details: Record<string, unknown>; created_at: string };

function prettyDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function printable(value: unknown): string {
  if (value === null || value === undefined || value === "") return "Not provided";
  if (Array.isArray(value)) return value.length ? value.join(", ") : "None selected";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

function DetailGroup({ title, items }: { title: string; items: Array<[string, unknown]> }) {
  return (
    <details className="request-detail-group" open>
      <summary>{title}<span aria-hidden="true">⌄</span></summary>
      <dl className="request-detail-dl">
        {items.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{printable(value)}</dd></div>
        ))}
      </dl>
    </details>
  );
}

export function RequestDetail({ request, notes: initialNotes, events }: { request: RequestRecord; notes: NoteRecord[]; events: EventRecord[] }) {
  const [status, setStatus] = useState<RequestStatus>(request.status);
  const [savedStatus, setSavedStatus] = useState<RequestStatus>(request.status);
  const [notes, setNotes] = useState(initialNotes);
  const [noteBody, setNoteBody] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function saveStatus() {
    setSavingStatus(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/requests/" + request.id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Status could not be updated.");
      setSavedStatus(status);
      setNotice(result.auditSaved ? "Status updated and recorded." : "Status updated. The activity log could not be saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Status could not be updated.");
      setStatus(savedStatus);
    } finally {
      setSavingStatus(false);
    }
  }

  async function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!noteBody.trim()) return;
    setSavingNote(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/requests/" + request.id + "/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: noteBody }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Note could not be saved.");
      setNotes((current) => [result.note as NoteRecord, ...current]);
      setNoteBody("");
      setNotice("Internal note saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Note could not be saved.");
    } finally {
      setSavingNote(false);
    }
  }

  const p = request.payload;

  return (
    <>
      <div className="admin-request-heading">
        <div>
          <span className="eyebrow">{request.request_code} · Submitted {prettyDate(request.created_at)}</span>
          <h1>{request.airline_name}</h1>
          <p>Contact: {request.contact_name} · <a href={"mailto:" + request.contact_email}>{request.contact_email}</a></p>
        </div>
        <a className="button button--outline" href={"/api/admin/requests/" + request.id + "/brief"}>Download project brief ↓</a>
      </div>

      <div className="admin-request-layout">
        <div className="admin-request-main">
          <div className="admin-panel">
            <div className="admin-panel__heading"><div><span className="mono">REQUEST DETAILS</span><h2>Submitted requirements</h2></div></div>
            <DetailGroup title="01 · Airline information" items={[
              ["Airline name", p.airline.name], ["Callsign", p.airline.callsign], ["IATA", p.airline.iata],
              ["Country / region", p.airline.country], ["Website", p.airline.website], ["Discord", p.airline.discord],
              ["Community size", p.airline.communitySize], ["Simulators", p.airline.simulators], ["Description", p.airline.description],
            ]} />
            <DetailGroup title="02 · Existing setup" items={[
              ["Has website", p.current.hasWebsite], ["Website URL", p.current.websiteUrl],
              ["Existing systems", p.current.existingSystems], ["Keep / migrate", p.current.keepOrMigrate],
            ]} />
            <DetailGroup title="03 · Project goals" items={[
              ["Project type", p.goals.projectType], ["Primary goal", p.goals.primaryGoal],
              ["Success definition", p.goals.successDefinition], ["Additional context", p.goals.additionalContext],
            ]} />
            <DetailGroup title="04 · Brand and design" items={[
              ["Primary colour", p.brand.primaryColor], ["Secondary colour", p.brand.secondaryColor],
              ["Accent colour", p.brand.accentColor], ["Theme", p.brand.theme], ["Design style", p.brand.style],
              ["Typography", p.brand.typography], ["Reference websites", p.brand.references], ["Design notes", p.brand.designNotes],
            ]} />
            <DetailGroup title="05 · Website structure" items={[["Pages", p.pages], ["Custom pages", p.customPages]]} />
            <DetailGroup title="06 · Features and functional detail" items={[
              ["Selected features", p.features],
              ...Object.entries(p.featureDetails).map(([feature, detail]) => [feature, detail] as [string, unknown]),
            ]} />
            <DetailGroup title="07 · Accounts and permissions" items={[
              ["Roles", p.accounts.roles], ["Registration", p.accounts.registration],
              ["Login methods", p.accounts.loginMethods], ["Access rules", p.accounts.accessRules],
            ]} />
            <DetailGroup title="08 · Backend and integrations" items={[
              ["Data to store", p.backend.dataToStore], ["Integrations", p.backend.integrations],
              ["Integration detail", p.backend.integrationDetails], ["Synchronisation", p.backend.syncNeeds],
            ]} />
            <DetailGroup title="09 · Files and content" items={[["Asset notes", p.assets.notes]]} />
            <DetailGroup title="10 · Hosting and domain" items={[
              ["Domain status", p.hosting.domainStatus], ["Domain", p.hosting.domain],
              ["Hosting status", p.hosting.hostingStatus], ["Provider preference", p.hosting.providerPreference],
              ["Migration notes", p.hosting.migrationNotes],
            ]} />
            <DetailGroup title="11 · Budget and timing" items={[
              ["Budget", p.plan.budget], ["Timeline", p.plan.timeline], ["Target date", p.plan.deadline],
              ["Support", p.plan.support], ["Additional requirements", p.plan.extraRequirements],
            ]} />
            <DetailGroup title="12 · Contact" items={[
              ["Name", p.contact.name], ["Email", p.contact.email], ["Discord", p.contact.discord],
              ["Preferred contact", p.contact.preferredContact], ["Message", p.contact.message],
            ]} />
          </div>

          <section className="admin-panel">
            <div className="admin-panel__heading"><div><span className="mono">PRIVATE NOTES</span><h2>Internal discussion</h2></div></div>
            <form className="admin-note-form" onSubmit={addNote}>
              <label htmlFor="internal-note">Add a note (only visible to administrators)</label>
              <textarea id="internal-note" rows={3} maxLength={4000} value={noteBody} onChange={(event) => setNoteBody(event.target.value)} placeholder="Questions to clarify, feasibility checks, next steps…" />
              <button className="button button--primary" type="submit" disabled={savingNote || !noteBody.trim()}>{savingNote ? "Saving…" : "Save internal note"} <span aria-hidden="true">↗</span></button>
            </form>
            <div className="admin-notes-list">
              {notes.length === 0 ? <p className="admin-muted">No internal notes yet.</p> : notes.map((note) => (
                <article key={note.id}><p>{note.body}</p><time>{prettyDate(note.created_at)}</time></article>
              ))}
            </div>
          </section>
        </div>

        <aside className="admin-request-aside">
          <section className="admin-panel admin-sticky-panel">
            <span className="mono">PROJECT WORKFLOW</span>
            <h2>Request status</h2>
            <label htmlFor="request-status">Current status</label>
            <select id="request-status" value={status} onChange={(event) => setStatus(event.target.value as RequestStatus)}>
              {requestStatuses.map((item) => <option value={item} key={item}>{requestStatusLabels[item]}</option>)}
            </select>
            <button type="button" className="button button--primary button--full" onClick={saveStatus} disabled={savingStatus || status === savedStatus}>{savingStatus ? "Saving…" : "Save status"}</button>
            {error && <p className="form-error" role="alert">{error}</p>}
            {notice && <p className="admin-success" role="status">{notice}</p>}
            <div className="admin-aside-divider" />
            <span className="mono">CONTACT</span>
            <a className="admin-contact-link" href={"mailto:" + request.contact_email}>{request.contact_email}</a>
            {p.contact.discord && <p>{p.contact.discord}</p>}
            <div className="admin-aside-divider" />
            <span className="mono">ATTACHMENTS</span>
            {request.attachments?.length ? (
              <div className="attachment-list">
                {request.attachments.map((file, index) => (
                  <a key={file.path} href={"/api/admin/requests/" + request.id + "/files/" + index}>
                    <span>{file.name}</span><small>{(file.size / 1024).toFixed(0)} KB · Download ↗</small>
                  </a>
                ))}
              </div>
            ) : <p className="admin-muted">No files attached.</p>}
            <div className="admin-aside-divider" />
            <span className="mono">ACTIVITY</span>
            <div className="admin-activity">
              {events.length ? events.map((event) => (
                <div key={event.id}><strong>{event.event_type.replaceAll("_", " ")}</strong><small>{prettyDate(event.created_at)}</small><span>{printable(event.details)}</span></div>
              )) : <p className="admin-muted">No activity recorded yet.</p>}
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}