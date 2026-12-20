// Shown instantly while a route segment loads (Next.js Suspense boundary).
export default function Loading() {
  return (
    <section className="section" aria-busy="true" aria-live="polite">
      <div className="container">
        <span className="sr-only">Loading…</span>
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line short" />
        <div className="grid" style={{ marginTop: "2rem" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton skeleton-card" />
          ))}
        </div>
      </div>
    </section>
  );
}
