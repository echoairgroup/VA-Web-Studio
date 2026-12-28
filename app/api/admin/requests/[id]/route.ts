import { NextResponse, type NextRequest } from "next/server";
import { getAdminContext } from "@/lib/admin";
import { requestStatuses } from "@/lib/status";

export const dynamic = "force-dynamic";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await getAdminContext();
  if (!admin) return NextResponse.json({ error: "Administrator access required." }, { status: 401 });

  const { id } = await context.params;
  if (!uuidPattern.test(id)) return NextResponse.json({ error: "Invalid request reference." }, { status: 400 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const status = (body as { status?: unknown })?.status;
  if (typeof status !== "string" || !requestStatuses.includes(status as (typeof requestStatuses)[number])) {
    return NextResponse.json({ error: "Choose a valid project status." }, { status: 400 });
  }

  const { data, error } = await admin.supabase
    .from("project_requests")
    .update({ status })
    .eq("id", id)
    .select("id, status")
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "The request could not be updated." }, { status: 404 });
  }

  const { error: eventError } = await admin.supabase.from("project_request_events").insert({
    request_id: id,
    actor_id: admin.userId,
    event_type: "status_changed",
    details: { status },
  });

  return NextResponse.json({ ok: true, request: data, auditSaved: !eventError });
}