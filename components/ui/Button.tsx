import type { ReactNode, MouseEventHandler } from "react";
import Link from "next/link";

type Variant = "primary" | "outline-light" | "ghost";

const variants: Record<Variant, string> = {
  primary: "btn btn-gold",
  "outline-light": "btn btn-line",
  ghost: "inline-flex min-h-[44px] items-center text-gold-deep underline underline-offset-4 hover:text-navy",
};

/* Button that renders a Next Link for internal hrefs, or a plain anchor otherwise */
export default function Button({
  href,
  variant = "primary",
  onClick,
  ariaLabel,
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  onClick?: MouseEventHandler;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}) {
  const classes = `${variants[variant]} ${className}`.trim();
  const internal = href.startsWith("/") || href.startsWith("#") || href.startsWith("mailto:");

  if (internal) {
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
