import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { studio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Apex Creative. Tell us what you're building — or email the studio directly.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-top">
            <p className="mono">Contact — New business</p>
            <p className="mono">Replies within two working days</p>
          </div>
          <h1 className="page-title">
            Tell us what you&apos;re <span className="serif">building.</span>
          </h1>
          <div className="page-lede">
            <p>
              The more specific the brief, the better the first conversation.
              Timings, budget range, what&apos;s already been tried — all
              welcome. If we&apos;re not the right studio for the job, we&apos;ll
              tell you who is.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container contact-grid">
          <ContactForm />

          <aside className="contact-side">
            <div className="contact-block">
              <p className="mono">Studio</p>
              <address>
                {studio.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <p style={{ marginTop: "0.4rem" }}>
                Nearest stations: Old Street, Shoreditch High Street.
              </p>
            </div>
            <div className="contact-block">
              <p className="mono">Direct</p>
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
              <a href={studio.phoneHref}>{studio.phone}</a>
              <p>{studio.hours}</p>
            </div>
            <div className="contact-block">
              <p className="mono">Follow</p>
              <div className="contact-socials">
                {studio.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-block">
              <p className="mono">What happens next</p>
              <p>
                01 — We reply with questions or a time to talk.
                <br />
                02 — A 45-minute call to see if we&apos;re a fit.
                <br />
                03 — A short, priced proposal within a week.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
