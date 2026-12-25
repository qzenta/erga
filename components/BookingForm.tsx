"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { trackEvent, trackGenerateLead } from "@/lib/analytics";
import {
  CALLOUT_FEE,
  CERTIFICATE_REASONS,
  JOBS,
  PROPERTY_KINDS,
  ROLES,
  TIMINGS,
  isJob,
} from "@/lib/electrical";
import type { JobKey } from "@/lib/electrical";
import { SITE, mailLink, whatsappLink } from "@/lib/site";

const STEPS = ["The job", "The details", "Where and when", "Your details"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const empty = {
  job: "",
  reason: "",
  issue: "",
  property_kind: "",
  role: "",
  address: "",
  preferred_time: "",
  name: "",
  phone: "",
  email: "",
  consent: false,
  website: "",
};

type Values = typeof empty;
type Key = keyof Values;
type Errors = Partial<Record<Key, string>>;

function check(step: number, v: Values): Errors {
  const e: Errors = {};
  if (step === 0 && !isJob(v.job)) e.job = "Choose one to carry on.";
  if (step === 1) {
    if (v.job === "certificate") {
      if (!v.reason) e.reason = "Choose what the certificate is for.";
    } else if (!v.issue.trim()) {
      e.issue = "Tell us what is happening, in a few words.";
    }
  }
  if (step === 2) {
    if (!v.property_kind) e.property_kind = "Choose the kind of property.";
    if (!v.role) e.role = "Choose one.";
    if (!v.address.trim()) e.address = "Enter the suburb.";
    if (!v.preferred_time) e.preferred_time = "Choose a time that suits you.";
  }
  if (step === 3) {
    if (!v.name.trim()) e.name = "Enter your name.";
    if (v.phone.replace(/\D/g, "").length < 9) e.phone = "Enter a phone number we can reach you on.";
    if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = "Check the email address, or leave it empty.";
    if (!v.consent) e.consent = "Tick the box to accept the callout fee terms.";
  }
  return e;
}

/* /book?type=emergency, for example, opens on the second step. */
export default function BookingForm() {
  const type = useSearchParams().get("type");
  const job = isJob(type) ? type : undefined;
  return <Steps key={job ?? "none"} job={job} />;
}

function Steps({ job }: { job?: JobKey }) {
  const [step, setStep] = useState(job ? 1 : 0);
  const [values, setValues] = useState<Values>({ ...empty, job: job ?? "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [reference, setReference] = useState<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  /* After a step change, start keyboards and screen readers at its title. */
  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [step, reference]);

  const set = <K extends Key>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const go = (next: number) => {
    moved.current = true;
    setErrors({});
    setFailure("");
    setStep(next);
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;

    const found = check(step, values);
    const first = Object.keys(found)[0];
    if (first) {
      setErrors(found);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (step < STEPS.length - 1) {
      trackEvent("booking_step", { step: step + 2, job: values.job });
      go(step + 1);
      return;
    }

    setSending(true);
    setFailure("");
    try {
      const res = await fetch("/api/electrical-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => null);
      if (res.ok) {
        trackGenerateLead("electrical_booking");
        moved.current = true;
        setReference(typeof json?.reference === "string" ? json.reference : "");
      } else {
        setFailure(json?.error ?? "Your booking did not go through.");
      }
    } catch {
      setFailure("Your booking did not go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const jobLabel = isJob(values.job) ? JOBS[values.job].label : "";
  const asMessage = [
    `Hi Erga, I would like to book. ${jobLabel}.`,
    values.reason && `For: ${values.reason}.`,
    values.issue.trim(),
    values.address.trim() && `Suburb: ${values.address.trim()}.`,
    values.preferred_time && `When: ${values.preferred_time}.`,
  ]
    .filter(Boolean)
    .join(" ");

  if (reference !== null) {
    return (
      <div className="grid justify-items-start gap-6">
        <h2 ref={title} tabIndex={-1} className="display-lg outline-none">We have your booking</h2>
        {reference && (
          <p className="lead">
            Your reference is <strong className="whitespace-nowrap text-navy">{reference}</strong>. Keep it in case you write to us.
          </p>
        )}
        <ol className="grid list-decimal gap-2 pl-5 text-soft">
          <li>We contact you within one business day to confirm a time and the street address.</li>
          <li>The electrician visits and inspects the job.</li>
          <li>You get a price in writing, and you decide.</li>
        </ol>
        {values.job === "emergency" && <SafetyNote />}
        <a
          href={whatsappLink(reference ? `Hi Erga, my booking reference is ${reference}. ` : undefined)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_whatsapp", { location: "booking_success" })}
          className="btn btn-navy"
        >
          WhatsApp us about it
        </a>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={onSubmit} noValidate data-clarity-mask="true" className="grid gap-8">
      <div>
        <p className="mb-3 font-medium text-gold-deep">
          Step {step + 1} of {STEPS.length}
        </p>
        <ol className="grid grid-cols-4 gap-1.5" aria-hidden="true">
          {STEPS.map((name, index) => (
            <li key={name} className={`h-1.5 ${index <= step ? "bg-gold-light" : "bg-line-strong"}`} />
          ))}
        </ol>
      </div>

      <h2 ref={title} tabIndex={-1} className="display-lg outline-none">{STEPS[step]}</h2>

      {/* Hidden from people. A filled value marks the sender as a robot. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      {step === 0 && (
        <Choices
          legend="What do you need?"
          name="job"
          value={values.job}
          error={errors.job}
          onChange={(value) => set("job", value)}
          options={Object.entries(JOBS).map(([value, job]) => ({ value, label: job.label, hint: job.hint }))}
        />
      )}

      {step === 1 && (
        <>
          {values.job === "emergency" && <SafetyNote />}
          {values.job === "certificate" && (
            <Choices
              legend="What is the certificate for?"
              name="reason"
              value={values.reason}
              error={errors.reason}
              onChange={(value) => set("reason", value)}
              options={CERTIFICATE_REASONS.map((value) => ({ value, label: value }))}
            />
          )}
          <Field
            id="issue"
            label={
              values.job === "certificate"
                ? "Anything we should know? (optional)"
                : values.job === "work"
                  ? "What would you like done?"
                  : "What is happening?"
            }
            hint={
              values.job === "certificate"
                ? "For example: a transfer date, or an older certificate."
                : values.job === "work"
                  ? "For example: two new plugs in the kitchen."
                  : "For example: the main switch trips when the geyser comes on."
            }
            error={errors.issue}
          >
            {(props) => (
              <textarea {...props} name="issue" rows={5} maxLength={2000} value={values.issue} onChange={(e) => set("issue", e.target.value)} className="field" />
            )}
          </Field>
        </>
      )}

      {step === 2 && (
        <>
          <Choices
            legend="What kind of property is it?"
            name="property_kind"
            value={values.property_kind}
            error={errors.property_kind}
            onChange={(value) => set("property_kind", value)}
            options={PROPERTY_KINDS.map((value) => ({ value, label: value }))}
          />
          <Choices
            legend="Your part in it"
            name="role"
            value={values.role}
            error={errors.role}
            onChange={(value) => set("role", value)}
            options={ROLES.map((value) => ({ value, label: value }))}
          />
          {values.role === ROLES[1] && (
            <p className="border-l-2 border-gold-light pl-4 text-soft">
              Please check with your landlord or agent first, because the work
              may need their approval.
            </p>
          )}
          <Field id="address" label="Suburb" hint="The suburb is enough. We ask for the street address when we confirm the visit." error={errors.address}>
            {(props) => (
              <input {...props} name="address" type="text" autoComplete="address-level2" maxLength={200} value={values.address} onChange={(e) => set("address", e.target.value)} className="field" />
            )}
          </Field>
          <Choices
            legend="When suits you?"
            name="preferred_time"
            value={values.preferred_time}
            error={errors.preferred_time}
            onChange={(value) => set("preferred_time", value)}
            options={TIMINGS.map((value) => ({ value, label: value }))}
          />
        </>
      )}

      {step === 3 && (
        <>
          <Field id="name" label="Name" error={errors.name}>
            {(props) => (
              <input {...props} name="name" type="text" autoComplete="name" maxLength={100} value={values.name} onChange={(e) => set("name", e.target.value)} className="field" />
            )}
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone}>
            {(props) => (
              <input {...props} name="phone" type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={(e) => set("phone", e.target.value)} className="field" />
            )}
          </Field>
          <Field id="email" label="Email (optional)" error={errors.email}>
            {(props) => (
              <input {...props} name="email" type="email" autoComplete="email" maxLength={254} value={values.email} onChange={(e) => set("email", e.target.value)} className="field" />
            )}
          </Field>

          <div className="border-y border-line-strong py-5">
            <p className="font-semibold">You are booking</p>
            <p className="mt-1 text-soft">
              {[jobLabel, values.reason, values.address, values.preferred_time].filter(Boolean).join(", ")}
            </p>
          </div>

          <div>
            <label className="flex items-start gap-3.5">
              <input
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={(e) => set("consent", e.target.checked)}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="mt-0.5 h-6 w-6 shrink-0 accent-navy"
              />
              <span>
                I understand that the {CALLOUT_FEE} callout fee applies if I
                decline the quote after the inspection.
              </span>
            </label>
            <ErrorText id="consent-error">{errors.consent}</ErrorText>
          </div>

          <p className="text-[15px] text-soft">
            We use these details to arrange your visit, and keep the time you
            accepted the fee and your internet address as a record. See the{" "}
            <Link href="/privacy" target="_blank" className="text-link">privacy page</Link>.
          </p>
        </>
      )}

      <div role="alert">
        {failure && (
          <div className="grid justify-items-start gap-2 border-l-4 border-red-700 bg-red-50 p-5">
            <p className="font-semibold text-red-800">{failure}</p>
            <p>
              Your answers are still here. You can also{" "}
              <a href={whatsappLink(asMessage)} target="_blank" rel="noopener noreferrer" className="text-link">
                send them on WhatsApp
              </a>{" "}
              or email <a href={mailLink} className="text-link">{SITE.email}</a>.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} disabled={sending} className="btn border-[1.5px] border-navy text-navy hover:bg-mist">
            Back
          </button>
        )}
        <button type="submit" disabled={sending} className="btn btn-navy disabled:opacity-60">
          {step < STEPS.length - 1 ? "Continue" : sending ? "Sending" : "Send my booking"}
        </button>
      </div>
    </form>
  );
}

function SafetyNote() {
  return (
    <div className="border-l-4 border-gold-light bg-mist p-5">
      <p className="font-semibold">Safety first</p>
      <p className="mt-1 text-soft">
        For a fire or an injury, call 112 from a cellphone now. If you can
        reach the main board safely, switch off the main switch and keep
        everyone away.
      </p>
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return <p id={id} className="mt-2 font-medium text-red-700">{children}</p>;
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      {hint && <p id={`${id}-hint`} className="mb-2.5 text-soft">{hint}</p>}
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": described || undefined })}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function Choices({
  legend,
  name,
  value,
  error,
  onChange,
  options,
}: {
  legend: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; hint?: string }[];
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option.value} className="choice">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-navy"
            />
            <span>
              <span className="block font-medium">{option.label}</span>
              {option.hint && <span className="block text-[15px] text-soft">{option.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  );
}
