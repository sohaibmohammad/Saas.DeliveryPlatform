import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
  id?: string;
}

export function SectionHeading({
  title,
  description,
  eyebrow,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-500">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className="text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-1.5 text-sm text-navy-600">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
