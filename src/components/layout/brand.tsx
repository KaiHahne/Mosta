/* eslint-disable @next/next/no-html-link-for-pages -- Full documents are intentional for offline navigation. */

interface BrandProps {
  motto: string;
  homeLabel: string;
  compact?: boolean;
}

/** Serif wordmark with a single red editorial rule. */
export function Brand({ motto, homeLabel, compact = false }: BrandProps) {
  return (
    <a href="/" aria-label={homeLabel} className="group inline-flex flex-col items-start">
      <span className={`${compact ? "text-3xl" : "text-5xl"} editorial-title relative pr-3`}>
        Mosta
        <span
          className="absolute bottom-1 right-0 h-1 w-2 bg-accent transition-all group-hover:w-3"
          aria-hidden="true"
        />
      </span>
      <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-muted">
        {motto}
      </span>
    </a>
  );
}
