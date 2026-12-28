import { createHash, randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";
import { projectRequestSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILES = 6;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

async function hasExpectedFileSignature(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const startsWith = (...signature: number[]) =>
    signature.every((byte, index) => bytes[index] === byte);

  if (file.type === "image/jpeg") return startsWith(0xff, 0xd8, 0xff);
  if (file.type === "image/png") return startsWith(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
  if (file.type === "image/webp") {
    return startsWith(0x52, 0x49, 0x46, 0x46) &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  }
  if (file.type === "application/pdf") {
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d;
  }
  return false;
}

async function notifyByEmail(details: {
  requestCode: string;
  airlineName: string;
  contactName: string;
  contactEmail: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const administrator = process.env.NOTIFICATION_EMAIL;

  if (!apiKey || !from || !administrator) return "not_configured";

  const summary = [
    "Project reference: " + details.requestCode,
    "Airline: " + details.airlineName,
    "Contact: " + details.contactName,
    "Email: " + details.contactEmail,
  ].map(escapeHtml).join("<br />");

  const send = async (to: string, subject: string, intro: string) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html: "<div style='font-family:Arial,sans-serif;line-height:1.6;color:#172334'><p>" +
          intro + "</p><p>" + summary + "</p><p>VA Web Studio</p></div>",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  };

  try {
    const results = await Promise.all([
      send(administrator, "New VA Web Studio request " + details.requestCode, "A new project enquiry has been submitted."),
      send(details.contactEmail, "We received your VA Web Studio enquiry", "Thank you. Your project enquiry has been saved for review."),
    ]);
    return results.every(Boolean) ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Project requests are not available yet. The site administrator must finish the secure database setup first." },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "The submitted form could not be read." }, { status: 400 });
  }

  // A quiet honeypot helps discard simple automated submissions.
  if (String(formData.get("company_website") ?? "").trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const payloadText = String(formData.get("payload") ?? "");
  if (payloadText.length > 65000) {
    return NextResponse.json({ error: "The project details are too large to process." }, { status: 413 });
  }

  let rawPayload: unknown;
  try {
    rawPayload = JSON.parse(payloadText);
  } catch {
    return NextResponse.json({ error: "The project details are not valid. Please review the form and try again." }, { status: 400 });
  }

  const parsed = projectRequestSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Some project details are missing or invalid. Please check the required fields." }, { status: 400 });
  }

  const files = formData.getAll("files").filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: "You can attach up to 6 files." }, { status: 400 });
  }
  if (files.some((file) => !allowedMimeTypes.has(file.type))) {
    return NextResponse.json({ error: "Only JPG, PNG, WebP and PDF attachments are accepted." }, { status: 400 });
  }
  if (files.reduce((total, file) => total + file.size, 0) > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: "The combined attachment size must stay under 4 MB." }, { status: 400 });
  }
  for (const file of files) {
    if (!(await hasExpectedFileSignature(file))) {
      return NextResponse.json({ error: "One of the uploaded files does not match its stated file type." }, { status: 400 });
    }
  }

  // Prefer the reverse-proxy supplied client IP. Do not trust the first
  // arbitrary x-forwarded-for entry, which can be supplied by a caller.
  const forwardedChain = request.headers.get("x-forwarded-for")?.split(",");
  const clientIp =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    forwardedChain?.[forwardedChain.length - 1]?.trim() ||
    "unknown";
  const salt = process.env.RATE_LIMIT_SALT || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "va-web-studio-rate-limit";
  const ipHash = createHash("sha256").update(salt + ":" + clientIp).digest("hex");
  const requestId = randomUUID();

  try {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase.rpc("submit_project_request", {
      p_request_id: requestId,
      p_payload: parsed.data,
      p_ip_hash: ipHash,
    });

    if (error) {
      if (error.message.includes("rate_limit_exceeded")) {
        return NextResponse.json({ error: "Too many requests were sent from this connection. Please try again in 15 minutes." }, { status: 429 });
      }
      console.error("Project request insert failed:", error.message);
      return NextResponse.json({ error: "The request could not be saved. Please try again later." }, { status: 500 });
    }

    const record = Array.isArray(data) ? data[0] : data;
    if (!record?.request_code) {
      return NextResponse.json({ error: "The request was not confirmed by the database. Please try again." }, { status: 500 });
    }

    let attachmentsSaved = files.length === 0;
    if (files.length > 0) {
      const uploaded: Array<{ path: string; name: string; type: string; size: number }> = [];
      let uploadFailed = false;

      for (const file of files) {
        const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 90) || "attachment";
        const path = "requests/" + requestId + "/" + randomUUID() + "-" + safeName;
        const { error: uploadError } = await supabase.storage.from("request-assets").upload(path, file, {
          contentType: file.type,
          upsert: false,
        });

        if (uploadError) {
          uploadFailed = true;
          break;
        }
        uploaded.push({ path, name: file.name.slice(0, 150), type: file.type, size: file.size });
      }

      if (!uploadFailed) {
        const { error: updateError } = await supabase
          .from("project_requests")
          .update({ attachments: uploaded })
          .eq("id", requestId);
        attachmentsSaved = !updateError;
      }

      if (!attachmentsSaved) {
        if (uploaded.length > 0) {
          await supabase.storage.from("request-assets").remove(uploaded.map((item) => item.path));
        }
      }
    }

    const emailStatus = await notifyByEmail({
      requestCode: record.request_code,
      airlineName: parsed.data.airline.name,
      contactName: parsed.data.contact.name,
      contactEmail: parsed.data.contact.email,
    });

    return NextResponse.json({
      ok: true,
      requestCode: record.request_code,
      emailStatus,
      attachmentsSaved,
    }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Project request handler failed:", error);
    return NextResponse.json({ error: "The request could not be saved. Please try again later." }, { status: 500 });
  }
}