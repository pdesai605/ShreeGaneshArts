"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

const NAV_ITEMS = [
  { label: "WORK", href: "#work" },
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen || prefersReducedMotion()) return;

    gsap.fromTo(
      ".site-nav__overlay-link",
      { y: "var(--motion-offset)", opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      }
    );
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="site-nav">
        <a href="#" className="site-nav__logo" data-cursor="link">
          Shree Ganesh Arts
        </a>

        <div className="site-nav__links site-nav__links--desktop">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="site-nav__link"
              data-cursor="link"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+919136009212"
            className="site-nav__phone"
            data-cursor="link"
          >
            +91 91360 09212
          </a>
        </div>

        <button
          type="button"
          className="site-nav__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          data-cursor="link"
        >
          <span
            style={{
              transform: menuOpen
                ? "translateY(clamp(0.3rem, 0.7vw, 0.4375rem)) rotate(45deg)"
                : undefined,
            }}
          />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span
            style={{
              transform: menuOpen
                ? "translateY(calc(clamp(0.3rem, 0.7vw, 0.4375rem) * -1)) rotate(-45deg)"
                : undefined,
            }}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="site-nav__overlay">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="site-nav__overlay-link"
              onClick={() => setMenuOpen(false)}
              data-cursor="link"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+919136009212"
            className="site-nav__phone"
            style={{ marginTop: "var(--space-lg)" }}
            data-cursor="link"
          >
            +91 91360 09212
          </a>
        </div>
      )}
    </>
  );
}
