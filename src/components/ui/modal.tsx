"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
}

/** Native dialog supplies focus trapping, Escape handling and a modal backdrop. */
export function Modal({ open, onClose, title, closeLabel, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="dialog-backdrop m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto border border-ink bg-paper-light p-0 text-ink shadow-none sm:w-[calc(100%-3rem)]"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      {open ? (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper-light/95 px-5 py-4 backdrop-blur sm:px-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Mosta
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex size-10 items-center justify-center border border-line hover:border-ink"
              aria-label={closeLabel}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
