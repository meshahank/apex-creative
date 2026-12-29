import type { Metadata } from "next";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Apex Creative — brand identities, digital products and art direction for ambitious organisations.",
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-top">
            <p className="mono">Work — 2024 / 2026</p>
            <p className="mono">6 projects · 3 disciplines</p>
          </div>
          <h1 className="page-title">
            Ideas that <span className="serif">made</span> it out of the studio.
          </h1>
          <div className="page-lede">
            <p>
              Six self-initiated projects, each one a working test of a belief:
              that restraint beats noise, that craft shows, and that a strong
              idea should survive contact with the real world.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container work-cards">
          {projects.map((project, i) => (
            <a href={`/work/${project.slug}`} className="work-card" key={project.slug}>
              <div className="work-card-media">
                <img src={project.cover} alt={project.coverAlt} loading={i < 2 ? "eager" : "lazy"} />
                <span className="work-card-index mono">{project.index} / 06</span>
              </div>
              <div className="work-card-meta">
                <span className="mono">{project.index}</span>
                <h2 className="work-card-title">{project.title}</h2>
                <p className="work-card-text">{project.summary}</p>
                <span className="work-card-go" aria-hidden="true">↗</span>
                <span className="mono" style={{ gridColumn: "2", color: "var(--muted)" }}>
                  {project.category} — {project.year}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-grid">
          <div>
            <p className="mono">Your project could be next</p>
            <h2>
              Bring us a <span className="serif">problem.</span>
            </h2>
          </div>
          <div className="cta-side">
            <a href="/contact" className="cta-email">
              Start a project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
