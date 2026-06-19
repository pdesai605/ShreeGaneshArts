"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    id: "01",
    title: "PRINTING",
    label: "PRINTING SOLUTIONS",
    bg: "bg-ink",
    textColor: "text-stock",
    desc: "From offset runs to UV finishes — precision print production at any scale, any substrate.",
    tags: ["OFFSET", "DIGITAL", "UV", "ECO", "LARGE FORMAT"],
    rule: true,
    image: "/service1.png",
    imageSide: "left" as const,
  },
  {
    id: "02",
    title: "FABRICATION",
    label: "FABRICATION & SIGNAGE",
    bg: "bg-press",
    textColor: "text-ink",
    desc: "Metal, acrylic, LED, ACP — built to withstand Mumbai weather and command attention.",
    tags: ["METAL", "ACRYLIC", "LED", "ACP", "3D LETTERS"],
    image: "/fab.png",
    imageSide: "left" as const,
    parallax: true,
  },
  {
    id: "03",
    title: "BRANDING",
    label: "BRANDING & VISUAL COMMUNICATION",
    bg: "bg-stock",
    textColor: "text-ink",
    desc: "Retail fitouts, corporate identity, vehicle wraps — your brand, physically present.",
    tags: ["RETAIL", "CORPORATE", "EVENTS", "VEHICLES", "WAYFINDING"],
    image: "/service2.png",
    imageSide: "right" as const,
  },
  {
    id: "04",
    title: null,
    label: "END-TO-END EXECUTION",
    bg: "bg-ink",
    finale: true,
    image: "/service3.jpg",
  },
];

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const reduced = prefersReducedMotion();

    let scrollTween: gsap.core.Tween | null = null;
    let parallaxTween: gsap.core.Tween | null = null;
    const ruleTriggers: ScrollTrigger[] = [];

    if (!reduced) {
      scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      const parallaxEl = parallaxRef.current;
      if (parallaxEl) {
        parallaxTween = gsap.to(parallaxEl, {
          x: () => -parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--space-xl")) || -80,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: 1,
          },
        });
      }

      document.querySelectorAll(".h-scroll-panel__rule").forEach((rule) => {
        const st = ScrollTrigger.create({
          trigger: rule,
          start: "left 80%",
          end: "left 20%",
          containerAnimation: scrollTween!,
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(rule, { scaleX: self.progress });
          },
        });
        ruleTriggers.push(st);
      });
    }

    return () => {
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      parallaxTween?.scrollTrigger?.kill();
      parallaxTween?.kill();
      ruleTriggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section id="services" ref={containerRef} className="h-scroll-container">
      <div ref={trackRef} className="h-scroll-track">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            className={`h-scroll-panel relative ${panel.bg}`}
          >
            {panel.finale ? (
              <div className="h-scroll-panel__finale">
                <div className="h-scroll-panel__finale-bg">
                  <Image
                    src={panel.image!}
                    alt=""
                    fill
                    className="object-cover opacity-20"
                    sizes="100vw"
                    loading="lazy"
                  />
                </div>
                <div className="h-scroll-panel__finale-content">
                  <h2 className="h-scroll-panel__finale-1">ONE CALL.</h2>
                  <p className="h-scroll-panel__finale-2">EVERYTHING HANDLED.</p>
                  <div className="h-scroll-panel__stats">
                    <span>500+ PROJECTS</span>
                    <span className="text-press">·</span>
                    <span>PAN-INDIA</span>
                    <span className="text-press">·</span>
                    <span>ONE ROOF</span>
                  </div>
                  <a
                    href="https://wa.me/919136009212"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-scroll-panel__cta"
                    data-cursor="link"
                  >
                    START A PROJECT →
                  </a>
                </div>
              </div>
            ) : (
              <div className="h-scroll-panel__inner">
                <div className="h-scroll-panel__grid">
                  {panel.imageSide === "left" && (
                    <div
                      ref={panel.parallax ? parallaxRef : undefined}
                      className="h-scroll-panel__image"
                    >
                      <Image
                        src={panel.image!}
                        alt={panel.title || "Service"}
                        fill
                        className="object-cover"
                        sizes="50vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className={`h-scroll-panel__content ${panel.textColor}`}>
                    <span className="h-scroll-panel__label">
                      {panel.id} — {panel.label}
                    </span>
                    <h2 className="h-scroll-panel__title">{panel.title}</h2>
                    {panel.rule && <div className="h-scroll-panel__rule" />}
                    <p className="h-scroll-panel__desc">{panel.desc}</p>
                    <div className="h-scroll-panel__tags">
                      {panel.tags?.map((tag) => (
                        <span key={tag} className="h-scroll-panel__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {panel.imageSide === "right" && (
                    <div className="h-scroll-panel__image">
                      <Image
                        src={panel.image!}
                        alt={panel.title || "Service"}
                        fill
                        className="object-cover"
                        sizes="50vw"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
