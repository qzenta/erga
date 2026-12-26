import type { NextRequest } from "next/server";
import { after, NextResponse } from "next/server";
import { notifyErga, writeTo } from "@/lib/brevo";
import { alreadyAnswered, clean, isEmail, mail, now, readForm, refuse, tooLong } from "@/lib/forms";
import { SITE } from "@/lib/site";

export async function POST(req: NextRequest) {
  const form = await readForm(req, "contact");
  if ("stop" in form) return form.stop;

  const { body } = form;
  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const about = clean(body.enquiryType);
  const property = clean(body.property);
  const message = clean(body.message, true);

  if (!name || !email || !message) return refuse("Please fill in your name, email address and message.");
  if (!isEmail(email)) return refuse("Please check your email address.");
  if (message.length < 10) return refuse("Please add a little more to your message.");
  if (tooLong([[name, 100], [email, 254], [phone, 30], [about, 60], [property, 200], [message, 2000]])) {
    return refuse("One of your answers is too long. Please shorten it.");
  }

  try {
    await notifyErga({
      replyTo: email,
      subject: `Website message from ${name}${about ? `: ${about}` : ""}`,
      html: mail({
        title: "New message from the website",
        intro: about || "Someone wrote through the contact form.",
        rows: [
          ["Name", name],
          ["Email", email],
          ["Phone", phone],
          ["Property", property],
          ["Message", message],
          ["Received", now()],
        ],
        end: "Reply to this mail to answer.",
      }),
    });
  } catch {
    return refuse("Your message did not go through.", 500);
  }

  /* Fixed wording, because it goes to whatever address was typed. It is sent
     after the visitor has the answer, and a failure is not the visitor's. */
  if (!alreadyAnswered(email)) {
    after(() =>
      writeTo(email, {
        subject: "Erga has your message",
        html: mail({
          title: "We have your message",
          intro: "Thank you for writing to Erga. We reply within one business day.",
          end: `If you did not write to us, you can ignore this mail. ${SITE.legalName}, ${SITE.email}`,
        }),
      }).catch((error) => console.error("[contact] acknowledgement not sent:", String(error))),
    );
  }

  return NextResponse.json({ ok: true });
}
