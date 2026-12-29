import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  detail?: string;
  accent?: boolean;
}

/** Compact numeric tile; values use tabular figures for stable scanability. */
export function MetricCard({ icon: Icon, label, value, detail, accent = false }: MetricCardProps) {
  return (
    <div className="paper-card min-w-0 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          {label}
        </p>
        <Icon
          className={`size-4 shrink-0 ${accent ? "text-accent" : "text-muted"}`}
          aria-hidden="true"
        />
      </div>
      <p
        className={`tabular-nums mt-3 text-2xl font-medium sm:text-3xl ${accent ? "text-accent" : "text-ink"}`}
      >
        {value}
      </p>
      {detail ? <p className="mt-1 truncate text-xs text-muted">{detail}</p> : null}
    </div>
  );
}
