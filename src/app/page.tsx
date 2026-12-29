import WorkIndex from "@/components/WorkIndex";
import { process, projects, services, studio } from "@/lib/content";

const marqueeItems = [
  "Brand strategy",
  "Visual identity",
  "Digital experience",
  "Art direction",
  "Packaging",
  "Naming",
];

export default function Home() {
  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="hero">
        <div className="container">
          <div className="hero-top">
            <p className="mono hero-eyebrow">
              <span className="dot" aria-hidden="true" />
              {studio.tagline} — {studio.city}
            </p>
            <p className="mono">Est. {studio.founded} · Booking Q2 2026</p>
          </div>

          <h1>
            <span className="line">We build brands</span>{" "}
            <span className="line">
              that <span className="serif">earn their</span>
            </span>{" "}
            <span className="line">
              <span className="serif">place</span> at the top.
            </span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-lede">
              Apex is an independent studio of eleven strategists, designers and
              writers. We help ambitious companies find a point of view — then
              make it visible across <strong>identity, product and campaign</strong>.
            </p>
            <div className="hero-actions">
              <a href="/work" className="btn btn-dark">
                See the work <span aria-hidden="true">↗</span>
              </a>
              <a href="/services" className="btn btn-outline">
                What we do
              </a>
            </div>
            <figure className="hero-figure">
              <img src="/images/atelier-2.jpg" alt="A model wearing a belted camel coat on stone steps" />
              <figcaption className="mono">Atelier Noma — SS26</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ───────── Marquee ───────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {marqueeItems.map((item) => (
                <span className="marquee-item" key={item}>
                  {item} <i>✳</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ───────── Selected work ───────── */}
      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">01 — Selected work</p>
              <h2 className="section-title">
                Six ideas we <span className="serif">couldn&apos;t</span> leave alone.
              </h2>
            </div>
            <a href="/work" className="section-link">
              All projects <span aria-hidden="true">↗</span>
            </a>
          </div>
          <WorkIndex />
        </div>
      </section>

      {/* ───────── Feature ───────── */}
      <section className="dark feature">
        <div className="feature-media">
          <img src="/images/kiln-1.jpg" alt="Hands shaping clay on a potter's wheel" loading="lazy" />
        </div>
        <div className="feature-body">
          <div>
            <p className="mono">Field notes — Kiln &amp; Co.</p>
            <h2 className="feature-title">
              We photograph the <em>process</em>, not just the product.
            </h2>
            <p className="feature-copy">
              For a ceramics studio that had outgrown the farmers&apos; market,
              the brand began at the wheel. Every label, glaze code and
              photograph starts with clay on hands — because that is what the
              customer is really buying.
            </p>
          </div>
          <div className="feature-foot">
            <p className="mono">Brand identity · Packaging · 2024</p>
            <a href="/work/kiln-and-co" className="btn btn-light">
              Read the case study <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">02 — What we do</p>
              <h2 className="section-title">
                Four disciplines, <span className="serif">one</span> studio.
              </h2>
            </div>
            <a href="/services" className="section-link">
              Services in detail <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="service-rows">
            {services.map((service) => (
              <a href="/services" className="service-row" key={service.number}>
                <span className="service-row-num mono">{service.number}</span>
                <span className="service-row-title">{service.title}</span>
                <span className="service-row-lead">{service.lead}</span>
                <span className="service-row-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Studio band ───────── */}
      <section className="section dark studio-band">
        <div className="container studio-band-grid">
          <div className="studio-band-media">
            <img src="/images/studio-1.jpg" alt="The Apex team working around a shared studio table" loading="lazy" />
            <div className="stamp" aria-hidden="true">11 people<br />1 table</div>
          </div>
          <div>
            <p className="mono">03 — The studio</p>
            <h2>
              Small on purpose.
              <br />
              Senior by <span className="serif">default.</span>
            </h2>
            <p className="band-copy">
              No account layer, no hand-offs to juniors. The people you meet in
              the first conversation are the people who make the work. We keep
              the studio at eleven so that everyone is in the room where it
              happens.
            </p>
            <dl className="fact-row">
              <div>
                <dt className="mono">Founded</dt>
                <dd>2014 — London</dd>
              </div>
              <div>
                <dt className="mono">Practice</dt>
                <dd>Brand, digital, art direction</dd>
              </div>
              <div>
                <dt className="mono">Engagements</dt>
                <dd>6–16 weeks, one at a time</dd>
              </div>
              <div>
                <dt className="mono">Sector</dt>
                <dd>Consumer, culture, technology</dd>
              </div>
            </dl>
            <a href="/studio" className="btn btn-outline-light">
              Meet the studio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">04 — How we work</p>
              <h2 className="section-title">
                A method that <span className="serif">respects</span> the deadline.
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

      {/* ───────── CTA ───────── */}
      <section className="cta-band">
        <div className="container cta-grid">
          <div>
            <p className="mono">05 — Next</p>
            <h2>
              Got something
              <br />
              worth <span className="serif">building?</span>
            </h2>
          </div>
          <div className="cta-side">
            <p className="mono">We take on six projects a year.</p>
            <a href={`mailto:${studio.email}`} className="cta-email">
              {studio.email} <span aria-hidden="true">↗</span>
            </a>
            <a href="/contact" className="section-link" style={{ color: "#fff", borderColor: "#fff" }}>
              Or fill in the brief form
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
