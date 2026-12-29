"use client";

import { useEffect } from "react";

import { translate } from "@/lib/i18n";

/** Last-resort error UI with no dependency on the application store or shell. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[mosta:global] GLOBAL_ERROR", { name: error.name, digest: error.digest });
  }, [error]);

  return (
    <html lang="ru">
      <body
        style={{
          margin: 0,
          background: "#F7F5F0",
          color: "#1A1A1A",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main
          style={{
            maxWidth: 560,
            margin: "10vh auto",
            padding: 32,
            border: "1px solid #E3120B",
            background: "#FAF9F6",
          }}
          role="alert"
        >
          <p style={{ color: "#E3120B", fontSize: 12, textTransform: "uppercase" }}>Mosta</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400 }}>
            {translate("ru", "error.title")}
          </h1>
          <p style={{ lineHeight: 1.6, color: "#6F6D68" }}>
            {translate("ru", "error.description")}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 44,
              marginTop: 16,
              padding: "10px 20px",
              border: 0,
              background: "#1A1A1A",
              color: "#FAF9F6",
            }}
          >
            {translate("ru", "error.retry")}
          </button>
        </main>
      </body>
    </html>
  );
}
