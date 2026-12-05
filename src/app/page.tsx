import Link from "next/link";
import { site } from "@/data/site";

export default function HomePage() {
  const { hero, services, stats } = site;

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{hero.title}</h1>
          <p className="lead">{hero.subtitle}</p>
          <div className="actions">
            <Link className="btn btn-primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </Link>
            <Link className="btn btn-ghost" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <h2>What we do</h2>
          <div className="grid">
            {services.map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container stats">
          {stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container cta">
          <h2>Ready to talk?</h2>
          <p>Tell us what you need and we will reply within one working day.</p>
          <Link className="btn btn-primary" href="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
