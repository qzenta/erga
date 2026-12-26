import { NextRequest, NextResponse } from "next/server";
import { sendEmail, ERGA_EMAIL } from "@/lib/brevo";

// ── Rate limiting ──────────────────────────────────────────────────────────────
const rateMap = new Map<string, { count: number; windowStart: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateMap.set(ip, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  return false;
}

// ── HTML escaping ──────────────────────────────────────────────────────────────
function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

function sast(): string {
  return (
    new Date().toLocaleString("en-ZA", {
      timeZone: "Africa/Johannesburg",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }) + " SAST"
  );
}

// ── Email templates ───────────────────────────────────────────────────────────

function notificationHtml(data: {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  property: string;
  message: string;
  timestamp: string;
}) {
  const row = (label: string, value: string) =>
    value
      ? `<tr style="border-top:1px solid #e2e8f0;">
           <td style="padding:8px 14px;font-size:12px;color:#64748b;width:130px;vertical-align:top;white-space:nowrap;">${label}</td>
           <td style="padding:8px 14px;font-size:13px;color:#0f172a;vertical-align:top;">${value}</td>
         </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:system-ui,-apple-system,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr><td align="center">
      <table width="580" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;border:1px solid #e2e8f0;overflow:hidden;max-width:580px;">
        <tr>
          <td style="background:#1B2A4A;padding:20px 28px;">
            <p style="margin:0;color:#ffffff;font-size:15px;font-weight:600;">Erga Properties</p>
            <p style="margin:4px 0 0;color:#c8d4e8;font-size:12px;">New Website Enquiry</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 16px;">
            <p style="margin:0;font-size:13px;color:#475569;">
              A new enquiry was submitted via <strong>erga.co.za</strong>.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 28px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;">
              <tr>
                <td style="padding:8px 14px;font-size:12px;color:#64748b;width:130px;vertical-align:top;white-space:nowrap;">Name</td>
                <td style="padding:8px 14px;font-size:13px;color:#0f172a;vertical-align:top;">${esc(data.name)}</td>
              </tr>
              ${row("Email", `<a href="mailto:${esc(data.email)}" style="color:#1B2A4A;text-decoration:none;">${esc(data.email)}</a>`)}
              ${row("Phone", esc(data.phone))}
              ${row("About", esc(data.enquiryType))}
              ${row("Property", esc(data.property))}
              ${row("Received", data.timestamp)}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 28px 8px;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;">Message</p>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:14px 16px;font-size:13px;color:#334155;line-height:1.65;">
              ${esc(data.message).replace(/\n/g, "<br>")}
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 28px 24px;">
            <p style="margin:0;font-size:12px;color:#94a3b8;">
              Hit reply to respond directly to ${esc(data.name)} at ${esc(data.email)}.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:14px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;">
            <p style="margin:0;font-size:11px;color:#94a3b8;">Erga Properties · info@erga.co.za</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/* Fixed wording only: nothing the visitor typed may appear here, because this
   goes to whatever address was typed. */
function autoReplyHtml(timestamp: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:system-ui,-apple-system,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr><td align="center">
      <table width="580" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;border:1px solid #e2e8f0;overflow:hidden;max-width:580px;">
        <tr>
          <td style="background:#1B2A4A;padding:20px 28px;">
            <p style="margin:0;color:#ffffff;font-size:15px;font-weight:600;">Erga Properties</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 28px 20px;">
            <p style="margin:0 0 14px;font-size:17px;font-weight:600;color:#0f172a;">Thank you for contacting Erga.</p>
            <p style="margin:0 0 12px;font-size:13px;color:#475569;line-height:1.65;">
              We've received your enquiry and will be in touch shortly.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 28px 24px;">
            <table cellpadding="0" cellspacing="0" style="background:#eef3fb;border-radius:6px;padding:16px 20px;width:100%;">
              <tr>
                <td>
                  <p style="margin:0 0 10px;font-size:12px;font-weight:600;color:#1B2A4A;">Contact us directly</p>
                  <p style="margin:0;font-size:13px;color:#334155;">
                    Email: <a href="mailto:info@erga.co.za" style="color:#1B2A4A;text-decoration:none;">info@erga.co.za</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:14px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;">
            <p style="margin:0;font-size:11px;color:#94a3b8;">
              Enquiry received: ${timestamp} · <a href="https://erga.co.za" style="color:#94a3b8;">erga.co.za</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// ── Route handler ─────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait 15 minutes before trying again." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Destructure plainly, then derive cleaned strings below — a missing form
  // field arrives as null (not undefined), so `?? ""` guards every read.
  const { name, email, phone, enquiryType, property, message, website } = body;

  // Honeypot: real visitors never fill the hidden "website" field.
  if (String(website ?? "").trim() !== "") return NextResponse.json({ ok: true });

  const nameClean = String(name ?? "").trim();
  const emailClean = String(email ?? "").trim();
  const phoneClean = String(phone ?? "").trim();
  const enquiryTypeClean = String(enquiryType ?? "").trim();
  const propertyClean = String(property ?? "").trim();
  const messageClean = String(message ?? "").trim();

  if (!nameClean || !emailClean || !messageClean) {
    return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (messageClean.length < 10) {
    return NextResponse.json(
      { error: "Please add a bit more detail to your message." },
      { status: 400 },
    );
  }

  // Length caps
  const caps: Record<string, { value: string; max: number }> = {
    name: { value: nameClean, max: 100 },
    email: { value: emailClean, max: 254 },
    phone: { value: phoneClean, max: 30 },
    enquiryType: { value: enquiryTypeClean, max: 60 },
    property: { value: propertyClean, max: 200 },
    message: { value: messageClean, max: 2000 },
  };
  for (const { value, max } of Object.values(caps)) {
    if (value.length > max) {
      return NextResponse.json(
        { error: "Please shorten your answer. One or more fields are too long." },
        { status: 400 },
      );
    }
  }

  const timestamp = sast();

  try {
    await sendEmail({
      to: { email: ERGA_EMAIL },
      replyTo: { email: emailClean },
      subject: `New enquiry from ${nameClean}${enquiryTypeClean ? `: ${enquiryTypeClean}` : ""}`,
      html: notificationHtml({
        name: nameClean,
        email: emailClean,
        phone: phoneClean,
        enquiryType: enquiryTypeClean,
        property: propertyClean,
        message: messageClean,
        timestamp,
      }),
    });
  } catch (err) {
    console.error("[contact/route] Brevo error:", err);
    return NextResponse.json(
      { error: "Failed to send your message. Please try again or email us at info@erga.co.za." },
      { status: 500 },
    );
  }

  // Erga has the enquiry now, so a failed acknowledgement is logged and the
  // visitor is not told that the message failed.
  try {
    await sendEmail({
      to: { email: emailClean },
      subject: "We received your enquiry: Erga",
      html: autoReplyHtml(timestamp),
    });
  } catch (err) {
    console.error("[contact/route] Acknowledgement not sent:", err);
  }

  return NextResponse.json({ ok: true });
}
