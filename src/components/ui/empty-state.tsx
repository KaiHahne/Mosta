import { SearchX } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

/** Useful zero-result state with an optional filter reset supplied by the parent. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="border border-dashed border-line-dark px-6 py-12 text-center">
      <SearchX className="mx-auto size-6 text-muted" aria-hidden="true" />
      <h3 className="mt-4 font-serif text-2xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
