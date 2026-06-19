"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    const targets = [
      line1Ref.current,
      line2Ref.current,
      buttonsRef.current,
    ].filter(Boolean);

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const offset =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--motion-offset"
        )
      ) || 60;

    gsap.set(targets, { opacity: 0, y: offset });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        });
      },
      once: true,
    });

    return () => st.kill();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact">
      <h2 ref={line1Ref} className="contact__line-1">
        LET&apos;S BUILD
      </h2>
      <h2 ref={line2Ref} className="contact__line-2">
        YOUR PRESENCE
      </h2>

      <div ref={buttonsRef} className="contact__actions">
        <a
          href="https://wa.me/919136009212"
          target="_blank"
          rel="noopener noreferrer"
          className="contact__btn contact__btn--stock"
          data-cursor="link"
        >
          WHATSAPP US
        </a>
        <a
          href="tel:+919136009212"
          className="contact__btn contact__btn--press"
          data-cursor="link"
        >
          CALL NOW
        </a>
      </div>

      <div className="contact__info">
        <a href="tel:+919136009212" data-cursor="link">
          +91 91360 09212
        </a>
        <span className="contact__sep">/</span>
        <a href="mailto:Shreeganesharts1@gmail.com" data-cursor="link">
          Shreeganesharts1@gmail.com
        </a>
        <span className="contact__sep">/</span>
        <span>Andheri (E), Mumbai</span>
      </div>
    </section>
  );
}
