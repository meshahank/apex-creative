"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="/" className="logo" aria-label="Apex Creative — home">
          <span className="logo-mark" aria-hidden="true">✳</span>
          <span className="logo-text">Apex</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={isActive(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="/contact" className="header-cta">
            Start a project
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobile">
            {links.map((link, i) => (
              <a key={link.href} href={link.href} style={{ animationDelay: `${i * 45}ms` }}>
                <span className="mono">0{i + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <p className="mono">London — Est. 2014</p>
            <a href="mailto:hello@apexcreative.studio">hello@apexcreative.studio</a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
