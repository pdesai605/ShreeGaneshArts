"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: "/service1.png", label: "VEHICLE WRAP" },
  { src: "/service2.png", label: "RETAIL FITOUT" },
  { src: "/service3.jpg", label: "SIGNAGE" },
  { src: "/service4.jpg", label: "EVENT BRANDING" },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    const items = section.querySelectorAll(".gallery__item");

    if (reduced) {
      gsap.set(items, { clipPath: "inset(0% 0 0 0)" });
      return;
    }

    gsap.set(items, { clipPath: "inset(100% 0 0 0)" });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 70%",
      onEnter: () => {
        gsap.to(items, {
          clipPath: "inset(0% 0 0 0)",
          duration: 1,
          stagger: 0.15,
          ease: "power3.inOut",
        });
      },
      once: true,
    });

    return () => st.kill();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="gallery">
      <p className="gallery__label">SELECTED WORK — 2020–2025</p>

      <div className="gallery__grid">
        {IMAGES.map((img) => (
          <div
            key={img.src}
            className="gallery__item gallery-image group"
            data-cursor="view"
          >
            <Image
              src={img.src}
              alt={img.label}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 45vw"
              loading="lazy"
            />
            <span className="gallery__item-label">{img.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
