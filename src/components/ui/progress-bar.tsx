interface ProgressBarProps {
  value: number;
  max: number;
  label: string;
  className?: string;
}

/** Accessible editorial progress indicator with a clamped visual width. */
export function ProgressBar({ value, max, label, className = "" }: ProgressBarProps) {
  const percentage = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div
      className={`h-1.5 w-full overflow-hidden bg-line ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
    >
      <div
        className="h-full bg-accent transition-[width] duration-500"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
