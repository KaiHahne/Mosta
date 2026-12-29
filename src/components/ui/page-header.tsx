import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}

/** Shared magazine-style heading for the four main routes. */
export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <header className="mb-8 grid gap-5 border-b border-ink pb-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
        <h1 className="editorial-title text-balance max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base">{description}</p>
      </div>
      {action ? <div className="md:pb-1">{action}</div> : null}
    </header>
  );
}
