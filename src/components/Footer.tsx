import { services, studio } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo">
              Apex<span className="logo-mark">✳</span>
            </p>
            <p className="footer-blurb">
              An independent brand and digital studio in London. We make
              identities, websites and campaigns with a point of view — and
              the patience to finish them.
            </p>
            <p className="footer-note">
              This site is a studio demonstration. {""}
              <a href="/studio#note">Read about the work shown.</a>
            </p>
          </div>

          <div className="footer-col">
            <p className="mono footer-label">Sitemap</p>
            <ul>
              <li><a href="/work">Work</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/studio">Studio</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="mono footer-label">Practice</p>
            <ul>
              {services.map((s) => (
                <li key={s.number}>
                  <a href="/services">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="mono footer-label">Studio</p>
            <address>
              {studio.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <p>
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
            </p>
            <p>
              <a href={studio.phoneHref}>{studio.phone}</a>
            </p>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          Apex<span>Creative</span>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Apex Creative Ltd. All rights reserved.</p>
          <p className="footer-bottom-right">
            <a href="https://www.instagram.com/" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/" rel="noreferrer">LinkedIn</a>
            <a href="https://www.are.na/" rel="noreferrer">Are.na</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
