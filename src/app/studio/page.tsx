import type { Metadata } from "next";
import { conceptNote, facts, studio, team } from "@/lib/content";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Apex Creative is an eleven-person independent brand and digital studio in London. Meet the people, the principles and the way we work.",
};

const values = [
  {
    title: "Clarity first",
    text: "If a sentence needs a second read, it needs a rewrite. In strategy and in design, the simplest version that is still true wins.",
  },
  {
    title: "Make it real",
    text: "We prototype early and show unfinished work. A rough idea in a browser teaches more than a polished deck ever will.",
  },
  {
    title: "Craft is respect",
    text: "Kerning, loading states, print colours: the details are how we show respect for the people on the other side of the screen.",
  },
  {
    title: "No passengers",
    text: "Small teams, direct conversations, no account layer. Everyone in the room can make a decision and defend it.",
  },
];

export default function StudioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-top">
            <p className="mono">Studio — London · Est. {studio.founded}</p>
            <p className="mono">11 people · 1 table</p>
          </div>
          <h1 className="page-title">
            A small studio with a <span className="serif">long</span> attention span.
          </h1>
        </div>
      </section>

      <section>
        <div className="container studio-intro">
          <div className="studio-images">
            <img src="/images/studio-3.jpg" alt="The Apex team in a working session around a table" />
            <img src="/images/studio-4.jpg" alt="The Apex studio space in London" loading="lazy" />
          </div>
          <p>
            We started in 2014 with two desks, one client and a stubborn belief
            that good design is mostly good judgement. Twelve years later the
            desks have moved to Rivington Street, the team is eleven strong,
            and the belief has not changed.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="facts-strip">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <p className="mono">{fact.label}</p>
                <p>{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="prose-grid">
            <span className="mono">01</span>
            <h3>How we got here</h3>
            <div>
              <p>
                Apex began as a freelance practice making books and identities
                for publishers and small manufacturers. That work taught us to
                care about paper, ink and the second read — and to treat
                websites with the same seriousness.
              </p>
              <p>
                Today we work across brand, digital and art direction for
                consumer, culture and technology companies across Europe. We
                still take on one or two projects a year for the love of it,
                mostly books and very small businesses.
              </p>
            </div>
          </div>

          <div className="prose-grid">
            <span className="mono">02</span>
            <h3>How we work</h3>
            <div>
              <p>
                One project at a time as lead studio. A two-week discovery
                before anything is priced in full. Weekly reviews where the
                work is shown in the browser, not in a slide deck. After launch
                we stay on call for a month, and we write everything down.
              </p>
              <p>
                We are deliberately small: eleven people, no account managers,
                no sales team. If we&apos;re talking to you about a project,
                you&apos;re talking to the people who will make it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">What we believe</p>
              <h2 className="section-title">
                Four rules we <span className="serif">actually</span> use.
              </h2>
            </div>
          </div>
          <div className="values-grid" style={{ marginTop: 0 }}>
            {values.map((value, i) => (
              <div className="value-item" key={value.title}>
                <span className="mono">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-left">
              <p className="mono">The team</p>
              <h2 className="section-title">
                Eleven people, <span className="serif">named</span> and accountable.
              </h2>
            </div>
          </div>
          <div className="team-list">
            {team.map((member, i) => (
              <div className="team-row" key={member.name}>
                <span className="mono">0{i + 1}</span>
                <span className="team-name">{member.name}</span>
                <span className="team-role">{member.role}</span>
                <span className="team-note">{member.note}</span>
              </div>
            ))}
          </div>

          <div className="note-box" id="note">
            <p className="mono">A note on this site</p>
            <p>{conceptNote}</p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-grid">
          <div>
            <p className="mono">Say hello</p>
            <h2>
              Come by the <span className="serif">studio.</span>
            </h2>
          </div>
          <div className="cta-side">
            <a href="/contact" className="cta-email">
              Plan a visit <span aria-hidden="true">↗</span>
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
