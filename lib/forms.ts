import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/* What both forms share on the server: the checks before a message is read,
   and the look of the mail. */

const LIMIT = 3;
const WINDOW = 15 * 60 * 1000;
const MAX_BYTES = 20_000;

/* Kept in memory, so it holds per running copy of the site and starts empty
   after a deploy. It slows a script down. It is not a wall. */
const seen = new Map<string, number[]>();

function tooMany(key: string, limit: number, window: number) {
  const now = Date.now();
  if (seen.size > 5_000) seen.clear();
  const recent = (seen.get(key) ?? []).filter((time) => now - time < window);
  if (recent.length >= limit) return true;
  seen.set(key, [...recent, now]);
  return false;
}

/* One acknowledgement a day to any address, because the form accepts whatever
   address is typed. */
export const alreadyAnswered = (email: string) =>
  tooMany(`mail:${email.toLowerCase()}`, 1, 24 * 60 * 60 * 1000);

export const refuse = (error: string, status = 400) => NextResponse.json({ error }, { status });

type Read = { body: Record<string, unknown>; ip: string } | { stop: NextResponse };

/* Reads the form, or says why not. A filled "website" field marks a robot, which
   is told that all went well. */
export async function readForm(req: NextRequest, form: string): Promise<Read> {
  const origin = req.headers.get("origin");
  const type = req.headers.get("content-type");
  if (!type?.includes("application/json")) return { stop: refuse("Invalid request.") };
  if (origin && URL.canParse(origin) && new URL(origin).host !== req.headers.get("host")) {
    return { stop: refuse("Invalid request.", 403) };
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (tooMany(`${form}:${ip}`, LIMIT, WINDOW)) {
    return { stop: refuse("Too many tries. Please wait 15 minutes, or send us a WhatsApp message.", 429) };
  }

  const text = await req.text();
  if (text.length > MAX_BYTES) return { stop: refuse("Your message is too long.", 413) };

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return { stop: refuse("Invalid request.") };
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) return { stop: refuse("Invalid request.") };

  const fields = body as Record<string, unknown>;
  if (clean(fields.website)) return { stop: NextResponse.json({ ok: true }) };
  return { body: fields, ip };
}

/* Text only, on one line unless `lines` is set, so that a name can't break a
   subject line. */
export function clean(value: unknown, lines = false) {
  if (typeof value !== "string") return "";
  return (lines ? value : value.replace(/\s+/g, " ")).trim();
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const tooLong = (limits: [string, number][]) => limits.some(([value, max]) => value.length > max);

export const now = () =>
  `${new Date().toLocaleString("en-ZA", {
    timeZone: "Africa/Johannesburg",
    dateStyle: "long",
    timeStyle: "short",
    hour12: false,
  })} SAST`;

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");

/* One look for every mail. All text is escaped here, so pass it as typed. Rows
   without a value are left out. */
export function mail({ title, intro, rows = [], end }: { title: string; intro: string; rows?: [string, string][]; end: string }) {
  const table = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 16px 10px 0;border-top:1px solid #d5dae3;color:#4a5670;vertical-align:top;width:130px;">${escape(label)}</td>` +
        `<td style="padding:10px 0;border-top:1px solid #d5dae3;vertical-align:top;">${escape(value).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f4f5f7;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.6;color:#1b2a4a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;">
      <tr><td style="background:#1b2a4a;border-bottom:3px solid #c2a14d;padding:22px 28px;color:#ffffff;font-size:19px;font-weight:600;">${escape(title)}</td></tr>
      <tr><td style="padding:24px 28px;">
        <p style="margin:0 0 18px;">${escape(intro)}</p>
        ${table && `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${table}</table>`}
        <p style="margin:18px 0 0;color:#4a5670;">${escape(end)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body>
</html>`;
}
