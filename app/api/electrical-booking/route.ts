import { randomInt } from "node:crypto";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { notifyErga } from "@/lib/brevo";
import { CALLOUT_FEE, CERTIFICATE_REASONS, JOBS, PROPERTY_KINDS, ROLES, TIMINGS, isJob } from "@/lib/electrical";
import { clean, isEmail, mail, now, readForm, refuse, tooLong } from "@/lib/forms";

/* Short code the customer can quote, such as E261226-7KQ4. It has no letters or
   digits that look alike, and it is a label only: it opens nothing. */
function newReference(): string {
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
  const letters = "ACDEFHJKMNPQRTWXY347";
  const code = Array.from({ length: 4 }, () => letters[randomInt(letters.length)]).join("");
  return `E${day.replaceAll("-", "").slice(2)}-${code}`;
}

export async function POST(req: NextRequest) {
  const form = await readForm(req, "booking");
  if ("stop" in form) return form.stop;

  const { body, ip } = form;
  const name = clean(body.name);
  const phone = clean(body.phone);
  const email = clean(body.email);
  const suburb = clean(body.address);
  const issue = clean(body.issue, true);
  const reason = clean(body.reason);
  const kind = clean(body.property_kind);
  const role = clean(body.role);
  const time = clean(body.preferred_time);
  const job = body.job;

  /* Fixed choices must be ones that the form offers. */
  if (
    !isJob(job) ||
    !PROPERTY_KINDS.includes(kind) ||
    !ROLES.includes(role) ||
    !TIMINGS.includes(time) ||
    (job === "certificate" && !CERTIFICATE_REASONS.includes(reason))
  ) {
    return refuse("Please answer every question.");
  }
  if (!name || !phone || !suburb || (!issue && job !== "certificate")) return refuse("Please answer every question.");
  if (email && !isEmail(email)) return refuse("Please check your email address, or leave it empty.");
  if (tooLong([[name, 100], [phone, 30], [email, 254], [suburb, 200], [issue, 2000]])) {
    return refuse("One of your answers is too long. Please shorten it.");
  }
  if (body.consent !== true) return refuse("Please accept the callout fee terms before you book.");

  const reference = newReference();

  try {
    await notifyErga({
      replyTo: email || undefined,
      subject: `${job === "emergency" ? "EMERGENCY: " : ""}Booking ${reference}, ${suburb} (${time})`,
      html: mail({
        title: `${job === "emergency" ? "Emergency booking" : "New booking"} ${reference}`,
        intro: JOBS[job].label,
        rows: [
          ["Name", name],
          ["Phone", phone],
          ["Email", email],
          ["Suburb", suburb],
          ["When", time],
          ["Certificate for", job === "certificate" ? reason : ""],
          ["Details", issue],
          ["Property", `${kind}. ${role}`],
          ["Fee accepted", `${now()}, from internet address ${ip}`],
        ],
        end: `The customer accepted that the ${CALLOUT_FEE} callout fee applies if they decline the quote.`,
      }),
    });
  } catch {
    return refuse("Your booking did not go through.", 500);
  }

  return NextResponse.json({ ok: true, reference });
}
