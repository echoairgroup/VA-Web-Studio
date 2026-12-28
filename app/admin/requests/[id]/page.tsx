import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { RequestDetail } from "@/components/request-detail";
import { getAdminContext } from "@/lib/admin";
import type { ProjectRequestPayload, RequestStatus } from "@/lib/validation";

export const metadata: Metadata = { title: "Project request", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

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
  attachments: Array<{ path: string; name: string; type: string; size: number }>;
  created_at: string;
  updated_at: string;
};

type NoteRecord = { id: string; body: string; created_at: string };

export default async function AdminRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminContext();
  if (!admin) redirect("/admin/login");

  const { id } = await params;
  const { data: request, error } = await admin.supabase.from("project_requests").select("*").eq("id", id).single();
  if (error || !request) notFound();

  const { data: notes } = await admin.supabase
    .from("project_request_notes")
    .select("id, body, created_at")
    .eq("request_id", id)
    .order("created_at", { ascending: false });

  const { data: events } = await admin.supabase
    .from("project_request_events")
    .select("id, event_type, details, created_at")
    .eq("request_id", id)
    .order("created_at", { ascending: false });

  return (
    <AdminShell email={admin.email}>
      <div className="container admin-content">
        <Link href="/admin" className="back-link back-link--admin">← All enquiries</Link>
        <RequestDetail request={request as RequestRecord} notes={(notes ?? []) as NoteRecord[]} events={(events ?? []) as Array<{ id: string; event_type: string; details: Record<string, unknown>; created_at: string }>} />
      </div>
    </AdminShell>
  );
}