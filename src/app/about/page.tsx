import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container narrow">
        <h1>About {site.name}</h1>
        <p className="lead">{site.about.mission}</p>
        <p>{site.about.story}</p>
      </div>
    </section>
  );
}
