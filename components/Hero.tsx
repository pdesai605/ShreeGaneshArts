"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import HeroCanvas from "./HeroCanvas";
import { prefersReducedMotion } from "@/lib/motion";

interface HeroProps {
  animate: boolean;
}

function splitIntoChars(text: string) {
  return text.split("").map((char, i) => (
    <span key={`${text}-${i}`} className="char inline-block">
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

export default function Hero({ animate }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!animate) return;

    const reduced = prefersReducedMotion();
    const chars = heroRef.current?.querySelectorAll(".char");
    const subline = sublineRef.current;
    if (!chars?.length) return;

    const offset =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--motion-offset"
        )
      ) || 60;

    if (reduced) {
      gsap.set(chars, { opacity: 1, y: 0 });
      if (subline) gsap.set(subline, { opacity: 0.5 });
      return;
    }

    gsap.set(chars, { y: offset, opacity: 0 });

    gsap.to(chars, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.04,
      ease: "power3.out",
      delay: 0.1,
    });

    if (subline) {
      gsap.fromTo(
        subline,
        { opacity: 0 },
        { opacity: 0.5, duration: 0.8, delay: 0.6, ease: "power2.out" }
      );
    }
  }, [animate]);

  return (
    <section id="about" ref={heroRef} className="hero">
      <HeroCanvas />

      <div className="hero__inner relative z-10">
        <p className="hero__meta">ANDHERI EAST, MUMBAI</p>

        <div className="hero__content">
          <h1 className="hero__headline">
            <span className="hero__line-1">{splitIntoChars("WE")}</span>
            <span className="hero__line-2">{splitIntoChars("BUILD")}</span>
            <span className="hero__line-3">{splitIntoChars("PRESENCE")}</span>
          </h1>

          <p ref={sublineRef} className="hero__subline opacity-0">
            Total printing · Branding · Fabrication — under one roof
          </p>
        </div>

        <div className="hero__bottom">
          <div />
          <div className="hero__scroll">
            <span className="hero__scroll-label">SCROLL</span>
            <div className="hero__scroll-track">
              <div className="scroll-line" />
            </div>
          </div>
          <svg
            className="hero__mark spin-slow"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" />
            <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1" />
            <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  );
}
