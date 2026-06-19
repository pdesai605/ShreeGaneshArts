"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true);
  const counterRef = useRef<HTMLSpanElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const counterWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("sga-loaded");
    if (seen === "true") {
      setVisible(false);
      onComplete();
      return;
    }

    if (prefersReducedMotion()) {
      sessionStorage.setItem("sga-loaded", "true");
      setVisible(false);
      onComplete();
      return;
    }

    const counter = counterRef.current;
    const topPanel = topPanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const counterWrap = counterWrapRef.current;
    if (!counter || !topPanel || !bottomPanel || !counterWrap) return;

    const obj = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("sga-loaded", "true");
        setVisible(false);
        onComplete();
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        counter.textContent = String(Math.round(obj.val)).padStart(2, "0");
      },
    });

    tl.to({}, { duration: 0.3 });

    tl.to(
      topPanel,
      { y: "-100%", duration: 0.9, ease: "power4.inOut" },
      "split"
    );

    tl.to(
      bottomPanel,
      { y: "100%", duration: 0.9, ease: "power4.inOut" },
      "split"
    );

    tl.to(
      counterWrap,
      { opacity: 0, duration: 0.4, ease: "power2.in" },
      "split+=0.3"
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999]">
      <div
        ref={topPanelRef}
        className="pointer-events-auto absolute top-0 left-0 h-1/2 w-full bg-ink"
      />
      <div
        ref={bottomPanelRef}
        className="pointer-events-auto absolute bottom-0 left-0 h-1/2 w-full bg-ink"
      />
      <div
        ref={counterWrapRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span ref={counterRef} className="loader__counter">
          00
        </span>
      </div>
    </div>
  );
}
