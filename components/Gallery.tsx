"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    src: "/service1.png",
    title: "Metro Fleet",
    category: "Vehicle Wrap",
    year: "2025",
    hoverLabel: "VEHICLE WRAP",
  },
  {
    src: "/service2.png",
    title: "Retail Branding",
    category: "Corporate Identity",
    year: "2025",
    hoverLabel: "RETAIL FITOUT",
  },
  {
    src: "/service3.jpg",
    title: "LED Signage",
    category: "Fabrication",
    year: "2024",
    hoverLabel: "SIGNAGE",
  },
  {
    src: "/service4.jpg",
    title: "Event Activation",
    category: "Event Branding",
    year: "2025",
    hoverLabel: "EVENT BRANDING",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop, isMobile } = context.conditions!;
        const triggers: ScrollTrigger[] = [];
        const tweens: gsap.core.Tween[] = [];

        if (reduced) {
          gsap.set(
            section.querySelectorAll(
              ".gallery-editorial__item, .gallery-mobile__card"
            ),
            { clearProps: "all", opacity: 1, y: 0, scale: 1, clipPath: "none" }
          );
          return;
        }

        if (isDesktop) {
          const items = section.querySelectorAll(".gallery-editorial__item");
          const imageWraps = section.querySelectorAll(
            ".gallery-editorial__image-inner"
          );

          gsap.set(items, { clipPath: "inset(100% 0 0 0)" });

          const revealSt = ScrollTrigger.create({
            trigger: section.querySelector(".gallery-editorial__canvas"),
            start: "top 75%",
            onEnter: () => {
              gsap.to(items, {
                clipPath: "inset(0% 0 0 0)",
                duration: 1.1,
                stagger: 0.14,
                ease: "power3.inOut",
              });
            },
            once: true,
          });
          triggers.push(revealSt);

          imageWraps.forEach((wrap, i) => {
            const tween = gsap.to(wrap, {
              y: (i % 2 === 0 ? -1 : 1) * 40,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            });
            tweens.push(tween);
          });
        }

        if (isMobile) {
          const cards = section.querySelectorAll(".gallery-mobile__card");

          cards.forEach((card) => {
            const imageInner = card.querySelector(".gallery-mobile__image-inner");
            gsap.set(card, { opacity: 0, y: 48, scale: 0.97 });
            if (imageInner) gsap.set(imageInner, { scale: 1.06 });

            const st = ScrollTrigger.create({
              trigger: card,
              start: "top 88%",
              onEnter: () => {
                gsap.to(card, {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.85,
                  ease: "power3.out",
                });
                if (imageInner) {
                  gsap.to(imageInner, {
                    scale: 1,
                    duration: 1.2,
                    ease: "power2.out",
                  });
                }
              },
              once: true,
            });
            triggers.push(st);
          });
        }

        return () => {
          triggers.forEach((st) => st.kill());
          tweens.forEach((t) => {
            t.scrollTrigger?.kill();
            t.kill();
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="gallery">
      <p className="gallery__label">SELECTED WORK — 2020–2025</p>

      {/* Mobile — intentionally separate layout */}
      <div className="gallery-mobile">
        {PROJECTS.map((project) => (
          <article key={project.src} className="gallery-mobile__card">
            <div className="gallery-mobile__image-wrap">
              <div className="gallery-mobile__image-inner">
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="90vw"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="gallery-mobile__meta">
              <h3 className="gallery-mobile__title">{project.title}</h3>
              <p className="gallery-mobile__category">{project.category}</p>
              <p className="gallery-mobile__year">{project.year}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop + tablet editorial */}
      <div className="gallery-editorial">
        <div className="gallery-editorial__canvas">
          {PROJECTS.map((project, i) => (
            <div
              key={project.src}
              className={`gallery-editorial__item gallery-editorial__item--${i + 1}`}
              data-cursor="view"
            >
              <div className="gallery-editorial__image-wrap">
                <div className="gallery-editorial__image-inner">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1200px) 45vw, (min-width: 768px) 42vw, 90vw"
                    loading="lazy"
                  />
                </div>
                <span className="gallery-editorial__label">
                  {project.hoverLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
