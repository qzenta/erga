"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Choices, Field } from "@/components/FormParts";
import { trackGenerateLead } from "@/lib/analytics";
import { TOPICS, isTopic } from "@/lib/contact";
import { SITE, mailLink, whatsappLink } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const empty = {
  topic: "",
  property: "",
  message: "",
  name: "",
  email: "",
  phone: "",
  website: "",
};

type Values = typeof empty;
type Key = keyof Values;
type Errors = Partial<Record<Key, string>>;

/* In the order of the fields, because the first error gets the focus. */
function check(v: Values): Errors {
  const e: Errors = {};
  if (!isTopic(v.topic)) e.topic = "Choose what it is about.";
  if (v.topic === "repair" && !v.property.trim()) e.property = "Enter the address of the property.";
  if (v.message.trim().length < 10) e.message = "Add a little more, so that we can help.";
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter an email address we can reply to.";
  return e;
}

/* /contact?about=repair, for example, opens with that choice made. */
export default function ContactForm() {
  const about = useSearchParams().get("about");
  const topic = isTopic(about) ? about : "";
  return <Form key={topic} topic={topic} />;
}

/* What the page shows until the browser has read the address. It holds the space,
   so that nothing jumps, and it can't be sent yet. */
export function ContactFormWaiting() {
  return <Form topic="" waiting />;
}

function Form({ topic, waiting = false }: { topic: string; waiting?: boolean }) {
  const [values, setValues] = useState<Values>({ ...empty, topic });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  const set = <K extends Key>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const repair = values.topic === "repair";
  const label = isTopic(values.topic) ? TOPICS[values.topic].label : "";

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;

    const found = check(values);
    const first = Object.keys(found)[0];
    if (first) {
      setErrors(found);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSending(true);
    setFailure("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          enquiryType: label,
          property: repair ? values.property : "",
          message: values.message,
          website: values.website,
        }),
      });
      if (res.ok) {
        trackGenerateLead("contact_form");
        setSent(true);
      } else {
        const json = await res.json().catch(() => null);
        setFailure(json?.error ?? "Your message did not go through.");
      }
    } catch {
      setFailure("Your message did not go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="grid justify-items-start gap-5">
        <h2 ref={done} tabIndex={-1} className="display-lg outline-none">We have your message</h2>
        <p className="lead">
          We reply within one business day, to {values.email.trim()}.
        </p>
      </div>
    );
  }

  const asMessage = [
    "Hi Erga.",
    label && `${label}.`,
    repair && values.property.trim() && `Address: ${values.property.trim()}.`,
    values.message.trim(),
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form ref={form} onSubmit={onSubmit} noValidate data-clarity-mask="true" className="grid gap-8">
      <h2 className="display-lg">Send a message</h2>

      {/* Hidden from people. A filled value marks the sender as a robot. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <Choices
        legend="What is it about?"
        name="topic"
        value={values.topic}
        error={errors.topic}
        onChange={(value) => set("topic", value)}
        options={Object.entries(TOPICS).map(([value, topic]) => ({ value, ...topic }))}
      />

      {values.topic === "electrical" && (
        <p className="border-l-2 border-gold-light pl-4 text-soft">
          Ready for a visit? <Link href="/book" className="text-link">Book a callout</Link> instead, and you get a reference number.
        </p>
      )}

      {repair && (
        <>
          <p className="border-l-2 border-gold-light pl-4 text-soft">
            Burning smell, sparks or shocks?{" "}
            <Link href="/electrical/emergency" className="text-link">Make it safe first</Link>.
          </p>
          <Field id="property" label="Address of the property" hint="Include the unit number, if there is one." error={errors.property}>
            {(props) => (
              <input {...props} name="property" type="text" autoComplete="street-address" maxLength={200} value={values.property} onChange={(e) => set("property", e.target.value)} className="field" />
            )}
          </Field>
        </>
      )}

      <Field
        id="message"
        label={repair ? "What is wrong, and since when?" : "Your message"}
        hint={values.topic === "lease" ? "Please leave out identity, bank and card numbers." : undefined}
        error={errors.message}
      >
        {(props) => (
          <textarea {...props} name="message" rows={6} maxLength={2000} value={values.message} onChange={(e) => set("message", e.target.value)} className="field" />
        )}
      </Field>

      <Field id="name" label="Name" error={errors.name}>
        {(props) => (
          <input {...props} name="name" type="text" autoComplete="name" maxLength={100} value={values.name} onChange={(e) => set("name", e.target.value)} className="field" />
        )}
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        {(props) => (
          <input {...props} name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={(e) => set("email", e.target.value)} className="field" />
        )}
      </Field>
      <Field id="phone" label="Phone number (optional)">
        {(props) => (
          <input {...props} name="phone" type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={(e) => set("phone", e.target.value)} className="field" />
        )}
      </Field>

      <p className="text-[15px] text-soft">
        We use these details to answer you. See the{" "}
        <Link href="/privacy" target="_blank" className="text-link">privacy page</Link>.
      </p>

      <div role="alert">
        {failure && (
          <div className="grid justify-items-start gap-2 border-l-4 border-red-700 bg-red-50 p-5">
            <p className="font-semibold text-red-800">{failure}</p>
            <p>
              Your message is still here. You can also{" "}
              <a href={whatsappLink(asMessage)} target="_blank" rel="noopener noreferrer" className="text-link">
                send it on WhatsApp
              </a>{" "}
              or email <a href={mailLink} className="text-link">{SITE.email}</a>.
            </p>
          </div>
        )}
      </div>

      <button type="submit" disabled={sending || waiting} className={`btn btn-navy justify-self-stretch sm:justify-self-start ${sending ? "opacity-60" : ""}`}>
        {sending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
