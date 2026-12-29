import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <article>
        <header className="case-hero">
          <div className="container">
            <nav className="crumbs mono" aria-label="Breadcrumb">
              <a href="/work">Work</a>
              <span aria-hidden="true">/</span>
              <span>{project.index}</span>
            </nav>
            <div className="case-kicker">
              <span className="mono">{project.category}</span>
              <span className="mono">—</span>
              <span className="mono">{project.year}</span>
              <span className="mono">—</span>
              <span className="mono">Studio concept</span>
            </div>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-summary">{project.summary}</p>
          </div>
          <div className="container">
            <figure className="case-cover">
              <img src={project.cover} alt={project.coverAlt} />
            </figure>
          </div>
        </header>

        <div className="container">
          <div className="case-meta">
            <div className="meta-item">
              <p className="mono">Project</p>
              <p>{project.title}</p>
            </div>
            <div className="meta-item">
              <p className="mono">Practice</p>
              <p>{project.category}</p>
            </div>
            <div className="meta-item">
              <p className="mono">Year</p>
              <p>{project.year}</p>
            </div>
            <div className="meta-item">
              <p className="mono">Scope</p>
              <p>{project.deliverables.length} workstreams</p>
            </div>
          </div>

          <div className="case-body">
            <div className="case-section">
              <div className="case-section-label">
                <span className="mono">01</span>
              </div>
              <h2>The brief</h2>
              <p className="case-section-text">{project.brief}</p>
            </div>
            <div className="case-section">
              <div className="case-section-label">
                <span className="mono">02</span>
              </div>
              <h2>The idea</h2>
              <p className="case-section-text">{project.idea}</p>
            </div>
            <div className="case-section">
              <div className="case-section-label">
                <span className="mono">03</span>
              </div>
              <h2>The work</h2>
              <p className="case-section-text">{project.work}</p>
            </div>

            <div className="case-gallery">
              {project.gallery.map((shot) => (
                <figure key={shot.src + shot.alt}>
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                  <figcaption className="mono">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>

            <div className="case-section" style={{ borderBottom: "none" }}>
              <div className="case-section-label">
                <span className="mono">04</span>
              </div>
              <h2>What we made</h2>
              <ul className="deliverables-grid">
                {project.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      <a href={`/work/${next.slug}`} className="next-project">
        <div className="next-project-media">
          <img src={next.cover} alt={next.coverAlt} loading="lazy" />
        </div>
        <div className="next-project-body">
          <div>
            <p className="mono">Next project — {next.index} / 06</p>
            <h2>{next.title}</h2>
          </div>
          <span className="next-arrow" aria-hidden="true">↗</span>
        </div>
      </a>
    </>
  );
}
