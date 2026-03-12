export default function DashboardHome() {
  return (
    <section className="rounded-2xl border border-border bg-surface-muted p-4 md:p-6 shadow-lg shadow-black/5">
      <h2 className="text-lg font-semibold mb-2">Overview</h2>
      <p className="text-sm text-text-muted">
        This is a protected dashboard page rendered on the server. Authentication
        is validated before this HTML is sent to the browser.
      </p>
    </section>
  );
}
