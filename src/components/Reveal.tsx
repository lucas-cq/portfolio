import type { ReactNode } from "react";

/** Plain wrapper. All content is visible on load, no scroll-reveal. */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function SectionHeading({ title }: { title: string }) {
  return <h2 className="mb-8 text-[32px]">{title}</h2>;
}
