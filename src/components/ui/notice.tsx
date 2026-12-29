import { AlertCircle, Info } from "lucide-react";
import type { ReactNode } from "react";

interface NoticeProps {
  title: string;
  children: ReactNode;
  tone?: "info" | "warning" | "error";
}

/** Visible, quiet fallback for offline, recovery and integration states. */
export function Notice({ title, children, tone = "info" }: NoticeProps) {
  const Icon = tone === "info" ? Info : AlertCircle;
  return (
    <aside
      className={`flex gap-3 border p-4 text-sm leading-6 ${
        tone === "error"
          ? "border-accent bg-accent/5 text-ink"
          : tone === "warning"
            ? "border-line-dark bg-amber-light/60 text-ink"
            : "border-line bg-paper-light text-muted"
      }`}
      role={tone === "error" ? "alert" : "status"}
    >
      <Icon
        className={`mt-1 size-4 shrink-0 ${tone === "error" ? "text-accent" : ""}`}
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </aside>
  );
}
