import type { ReactNode } from "react";

/* Page width, lined up with the header and footer */
export default function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`wrap ${className}`.trim()}>
      {children}
    </div>
  );
}
