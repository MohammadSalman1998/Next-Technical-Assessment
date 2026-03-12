"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/5">
        <h1 className="text-lg font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-text-muted">
          An unexpected error occurred. You can try again.
        </p>
        <pre className="mt-4 max-h-40 overflow-auto rounded-xl bg-surface-muted p-3 text-xs text-text">
          {error.message}
        </pre>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
          >
            Retry
          </button>
          {error.digest && (
            <span className="text-xs text-text-muted">
              Digest: {error.digest}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
