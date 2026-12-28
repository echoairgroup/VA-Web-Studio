import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminContext } from "@/lib/admin";

export const dynamic = "force-dynamic";
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const noteSchema = z.object({ body: z.string().trim().min(1).max(4000) });

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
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

  const parsed = noteSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Write a note before saving." }, { status: 400 });

  const { data, error } = await admin.supabase
    .from("project_request_notes")
    .insert({ request_id: id, author_id: admin.userId, body: parsed.data.body })
    .select("id, body, created_at")
    .single();

  if (error || !data) return NextResponse.json({ error: "The note could not be saved." }, { status: 500 });
  return NextResponse.json({ ok: true, note: data }, { status: 201 });
}