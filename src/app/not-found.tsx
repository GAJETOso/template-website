import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow cta">
        <h1>Page not found</h1>
        <p>The page you are looking for has moved or does not exist.</p>
        <Link className="btn btn-primary" href="/">
          Back to home
        </Link>
      </div>
    </section>
  );
}
