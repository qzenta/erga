/* Sends mail through Brevo. Set in Vercel:
   BREVO_API_KEY      the key
   NOTIFY_EMAIL_TO    where enquiries go, info@erga.co.za when empty
   NOTIFY_EMAIL_COPY  a second address that gets the same mail, optional */

const SENDER = { name: "Erga website", email: "info@erga.co.za" };

type Mail = { to: { email: string }[]; replyTo?: string; subject: string; html: string };

async function send({ to, replyTo, subject, html }: Mail) {
  const key = process.env.BREVO_API_KEY;
  if (!key) throw new Error("BREVO_API_KEY is not set");

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: SENDER,
      to,
      ...(replyTo && { replyTo: { email: replyTo } }),
      subject,
      htmlContent: html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  /* The status only: the answer can repeat a customer's address, and logs are
     no place for that. */
  if (!res.ok) throw new Error(`Brevo answered ${res.status}`);
}

/* To Erga. Two separate mails when there is a second address, so that a block
   on one does not stop the other. Fails only when neither was accepted. */
export async function notifyErga(mail: Omit<Mail, "to">) {
  const addresses = [process.env.NOTIFY_EMAIL_TO || "info@erga.co.za", process.env.NOTIFY_EMAIL_COPY].filter(
    (address): address is string => Boolean(address),
  );
  const results = await Promise.allSettled(addresses.map((email) => send({ ...mail, to: [{ email }] })));
  const failed = results.filter((result) => result.status === "rejected");
  failed.forEach((result) => console.error("[mail] not accepted:", String(result.reason)));
  if (failed.length === addresses.length) throw new Error("No notification was accepted");
}

export const writeTo = (email: string, mail: Omit<Mail, "to">) => send({ ...mail, to: [{ email }] });
