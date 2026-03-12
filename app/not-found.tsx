import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-xl shadow-black/5">
        <h1 className="text-lg font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-text-muted">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}