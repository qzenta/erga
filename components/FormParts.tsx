import type { ReactNode } from "react";

/* Labels, hints, errors and choice lists shared by the booking and contact forms. */

export function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return <p id={id} className="my-2 font-medium text-red-700">{children}</p>;
}

export function Field({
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

export function Choices({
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
      {/* Above the choices, because the bar at the foot of a phone can cover what is below them */}
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
      <div className={`grid gap-2.5 sm:grid-cols-2 ${options.some((option) => option.hint) ? "" : "grid-cols-2"}`}>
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
    </fieldset>
  );
}
