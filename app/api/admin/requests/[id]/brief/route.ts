import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin";
import { buildProjectBrief } from "@/lib/brief";

export const dynamic = "force-dynamic";
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await getAdminContext();
  if (!admin) return NextResponse.json({ error: "Administrator access required." }, { status: 401 });

  const { id } = await context.params;
  if (!uuidPattern.test(id)) return NextResponse.json({ error: "Invalid request reference." }, { status: 400 });

  const { data, error } = await admin.supabase.from("project_requests").select("*").eq("id", id).single();
  if (error || !data) return NextResponse.json({ error: "Project request not found." }, { status: 404 });

  const markdown = buildProjectBrief(data as Parameters<typeof buildProjectBrief>[0]);
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="' + data.request_code + '-project-brief.md"',
      "Cache-Control": "private, no-store",
    },
  });
}