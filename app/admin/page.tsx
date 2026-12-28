import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { getAdminContext } from "@/lib/admin";
import { requestStatusLabels, type RequestStatus } from "@/lib/status";

export const metadata: Metadata = { title: "Enquiry dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type RequestRow = {
  id: string;
  request_code: string;
  airline_name: string;
  contact_name: string;
  contact_email: string;
  status: RequestStatus;
  created_at: string;
  budget_range: string | null;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default async function AdminDashboardPage() {
  const admin = await getAdminContext();
  if (!admin) redirect("/admin/login");

  const { data, error } = await admin.supabase
    .from("project_requests")
    .select("id, request_code, airline_name, contact_name, contact_email, status, created_at, budget_range")
    .order("created_at", { ascending: false })
    .limit(100);

  const requests = (data ?? []) as RequestRow[];
  const counts = {
    total: requests.length,
    new: requests.filter((request) => request.status === "new").length,
    active: requests.filter((request) => ["reviewing", "awaiting_information", "proposal_sent", "accepted", "in_development", "client_review"].includes(request.status)).length,
    completed: requests.filter((request) => request.status === "completed").length,
  };

  return (
    <AdminShell email={admin.email}>
      <div className="container admin-content">
        <div className="admin-page-heading">
          <div><span className="eyebrow">Private administration</span><h1>Project enquiries</h1><p>Review incoming requests and keep each project moving.</p></div>
          <span className="admin-live-indicator"><i /> Secure session</span>
        </div>

        <div className="admin-stat-grid">
          <div><small>Recent requests</small><strong>{counts.total}</strong><span>Last 100 submissions</span></div>
          <div><small>New</small><strong>{counts.new}</strong><span>Awaiting first review</span></div>
          <div><small>In progress</small><strong>{counts.active}</strong><span>Under review or active</span></div>
          <div><small>Completed</small><strong>{counts.completed}</strong><span>Marked as delivered</span></div>
        </div>

        <section className="admin-panel">
          <div className="admin-panel__heading"><div><span className="mono">INBOX / 100 MAX</span><h2>Latest enquiries</h2></div><span className="admin-muted">Newest first</span></div>
          {error ? (
            <div className="admin-empty admin-empty--error"><strong>Could not load enquiries.</strong><p>Check that the migration is applied and your administrator account has app_metadata.role set to admin.</p></div>
          ) : requests.length === 0 ? (
            <div className="admin-empty"><strong>No project requests yet.</strong><p>New enquiries will appear here after the public form is connected to Supabase.</p></div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Airline / reference</th><th>Contact</th><th>Status</th><th>Submitted</th><th><span className="sr-only">Open request</span></th></tr></thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td><strong>{request.airline_name}</strong><small>{request.request_code}</small></td>
                      <td><strong>{request.contact_name}</strong><small>{request.contact_email}</small></td>
                      <td><span className={"status-pill status-pill--" + request.status}>{requestStatusLabels[request.status] || request.status}</span></td>
                      <td>{formatDate(request.created_at)}</td>
                      <td><Link className="table-open" href={"/admin/requests/" + request.id}>Open <span aria-hidden="true">↗</span></Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <p className="admin-footnote">Private enquiry information is only visible to authorised administrators. Do not copy customer details into public issues or portfolio content.</p>
      </div>
    </AdminShell>
  );
}