import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type Attachment = { path: string; name: string; type: string; size: number };

export async function GET(_request: Request, context: { params: Promise<{ id: string; index: string }> }) {
  const admin = await getAdminContext();
  if (!admin) return NextResponse.json({ error: "Administrator access required." }, { status: 401 });

  const { id, index: indexText } = await context.params;
  if (!uuidPattern.test(id)) return NextResponse.json({ error: "Invalid request reference." }, { status: 400 });

  const index = Number(indexText);
  if (!Number.isInteger(index) || index < 0 || index > 5) {
    return NextResponse.json({ error: "Invalid attachment." }, { status: 400 });
  }

  const { data, error } = await admin.supabase.from("project_requests").select("attachments").eq("id", id).single();
  if (error || !data) return NextResponse.json({ error: "Project request not found." }, { status: 404 });

  const attachments = (data.attachments ?? []) as Attachment[];
  const attachment = attachments[index];
  if (!attachment || typeof attachment.path !== "string") {
    return NextResponse.json({ error: "Attachment not found." }, { status: 404 });
  }

  try {
    const service = createSupabaseAdminClient();
    const { data: signed, error: signedError } = await service.storage.from("request-assets").createSignedUrl(attachment.path, 60, {
      download: attachment.name.replace(/[\r\n"]/g, "_"),
    });
    if (signedError || !signed?.signedUrl) {
      return NextResponse.json({ error: "The attachment could not be opened." }, { status: 500 });
    }
    return NextResponse.redirect(signed.signedUrl, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "The attachment service is not configured." }, { status: 503 });
  }
}