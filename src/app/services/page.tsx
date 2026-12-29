import type { Metadata } from "next";
import { process, services, studio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, visual identity, digital experience and art direction from Apex Creative — what we do, how we work and what you get.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-top">
            <p className="mono">Services — Four disciplines</p>
            <p className="mono">6–16 week engagements</p>
          </div>
          <h1 className="page-title">
            What we do, <span className="serif">and how.</span>
          </h1>
          <div className="page-lede">
            <p>
              Most studios sell hours. We prefer to sell a result: a brand that
              knows what it stands for, looks like it, and can be used by your
              team long after we&apos;ve gone. Every engagement starts with
              strategy and ends with something finished.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="service-blocks">
            {services.map((service) => (
              <div className="service-block" key={service.number}>
                <span className="service-num mono">{service.number}</span>
                <div>
                  <h2>{service.title}</h2>
                  <p className="service-lead">{service.lead}</p>
                </div>
                <div className="service-body">
                  <p>{service.body}</p>
                  <span className="mono">Typical deliverables</span>
                  <ul className="deliverables-grid">
                    {service.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">The process</p>
              <h2 className="section-title">
                Four steps. <span className="serif">No</span> theatre.
              </h2>
            </div>
          </div>
          <div className="process-grid">
            {process.map((item) => (
              <div className="process-item" key={item.step}>
                <span className="process-num mono">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="note-box">
            <p className="mono">Good to know</p>
            <p>
              We work with one client at a time as lead studio, alongside a
              small circle of trusted photographers, developers and makers. If
              your project needs something we don&apos;t do in-house, we&apos;ll
              say so early and bring in someone we&apos;d trust with our own
              name. Fixed scope and price after a two-week discovery.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-grid">
          <div>
            <p className="mono">Tell us what you&apos;re planning</p>
            <h2>
              Start with a <span className="serif">conversation.</span>
            </h2>
          </div>
          <div className="cta-side">
            <a href="/contact" className="cta-email">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${studio.email}`}
              className="section-link"
              style={{ color: "#fff", borderColor: "#fff" }}
            >
              {studio.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
