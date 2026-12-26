"use client";

import { useId, useState } from "react";

export type CalculatorField = {
  key: string;
  label: string;
  hint?: string;
  unit: "R" | "%" | "years";
  start: number;
};

export type CalculatorResult = {
  main: { label: string; value: string };
  rows: [string, string][];
};

const group = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

const read = (text: string, unit: CalculatorField["unit"]) =>
  unit === "R" ? Number(text.replace(/\D/g, "")) : Number(text.replace(",", ".").replace(/[^\d.]/g, "")) || 0;

/* One layout for every calculator: what you know on the left, the answer on
   the right. The answer changes while you type. */
export default function Calculator({
  title,
  intro,
  fields,
  compute,
  empty,
  note,
}: {
  title: string;
  intro: string;
  fields: CalculatorField[];
  compute: (values: Record<string, number>) => CalculatorResult | null;
  /** Shown when the figures give no answer */
  empty: string;
  note: string;
}) {
  const id = useId();
  const [text, setText] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.key, field.unit === "R" ? group(field.start) : String(field.start)])),
  );

  const values = Object.fromEntries(fields.map((field) => [field.key, read(text[field.key], field.unit)]));
  const result = compute(values);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <div className="grid content-start gap-8">
        <div className="grid gap-4">
          <h2 className="display-lg">{title}</h2>
          <p className="lead">{intro}</p>
        </div>
        <div className="grid items-end gap-x-6 gap-y-7 sm:grid-cols-2">
          {fields.map((field) => {
            const name = `${id}-${field.key}`;
            return (
              <div key={field.key}>
                <label htmlFor={name} className="mb-1.5 block font-semibold">{field.label}</label>
                {field.hint && <p id={`${name}-hint`} className="mb-2.5 text-[15px] text-soft">{field.hint}</p>}
                <div className="relative">
                  {field.unit === "R" && (
                    <span aria-hidden="true" className="absolute inset-y-0 left-4 flex items-center text-soft">R</span>
                  )}
                  <input
                    id={name}
                    inputMode={field.unit === "R" ? "numeric" : "decimal"}
                    autoComplete="off"
                    maxLength={14}
                    value={text[field.key]}
                    aria-describedby={field.hint ? `${name}-hint` : undefined}
                    onChange={(event) => setText((current) => ({ ...current, [field.key]: event.target.value }))}
                    onBlur={() => {
                      const value = values[field.key];
                      setText((current) => ({ ...current, [field.key]: field.unit === "R" ? group(value) : String(value) }));
                    }}
                    className={`field ${field.unit === "R" ? "!pl-9" : "!pr-16"}`}
                  />
                  {field.unit !== "R" && (
                    <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center text-soft">{field.unit}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="content-start bg-navy p-7 text-white sm:p-10 lg:self-start">
        <div aria-live="polite">
          {result ? (
            <>
              <p className="text-mist-on-navy">{result.main.label}</p>
              <p className="display-lg mt-1">{result.main.value}</p>
            </>
          ) : (
            <p>{empty}</p>
          )}
        </div>
        {result && (
          <dl className="mt-8 border-b border-white/25">
            {result.rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 border-t border-white/25 py-4">
                <dt className="text-mist-on-navy">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-6 text-[15px] text-mist-on-navy">{note}</p>
      </div>
    </div>
  );
}
