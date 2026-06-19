"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  { text: "SEEN", color: "text-stock" },
  { text: "IS", color: "text-stock" },
  { text: "REMEMBERED.", color: "text-stock" },
  { text: "PRINTED", color: "text-stock" },
  { text: "IS", color: "text-stock" },
  { text: "PERMANENT.", color: "text-press" },
  { text: "BUILT", color: "text-stock" },
  { text: "IS", color: "text-stock" },
  { text: "TRUSTED.", color: "text-stock" },
];

export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const reduced = prefersReducedMotion();
    const words = line.querySelectorAll(".statement__word");

    if (reduced) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    const offset =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--motion-offset"
        )
      ) * 0.5 || 40;

    gsap.set(words, { opacity: 0, y: offset });

    const triggers: ScrollTrigger[] = [];

    words.forEach((word, i) => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: `top+=${i * 8}% center`,
        end: `top+=${(i + 1) * 8}% center`,
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(word, {
            opacity: self.progress,
            y: offset * (1 - self.progress),
          });
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="statement">
      <div ref={lineRef} className="statement__text">
        {WORDS.map((word, i) => (
          <span
            key={i}
            className={`statement__word inline-block ${word.color}`}
          >
            {word.text}
          </span>
        ))}
      </div>
    </section>
  );
}
