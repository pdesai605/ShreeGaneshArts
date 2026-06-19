"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { isTouchDevice } from "@/lib/motion";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(!isTouchDevice());
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const view = viewRef.current;
    if (!dot || !ring || !view) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
    const viewX = gsap.quickTo(view, "x", { duration: 0.25, ease: "power3.out" });
    const viewY = gsap.quickTo(view, "y", { duration: 0.25, ease: "power3.out" });

    let viewRotation = 0;
    let rotationFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      viewX(e.clientX);
      viewY(e.clientY);
    };

    const onLinkEnter = () => {
      gsap.to(dot, { scale: 0, duration: 0.3, ease: "power2.out" });
      gsap.to(ring, {
        scale: 2,
        backgroundColor: "rgba(255,255,255,0.15)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onLinkLeave = () => {
      gsap.to(dot, { scale: 1, duration: 0.3, ease: "power2.out" });
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "transparent",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const onImageEnter = () => {
      gsap.set(dot, { opacity: 0 });
      gsap.set(ring, { opacity: 0 });
      gsap.set(view, { opacity: 1, scale: 1 });
    };

    const onImageLeave = () => {
      gsap.set(dot, { opacity: 1 });
      gsap.set(ring, { opacity: 1 });
      gsap.set(view, { opacity: 0, scale: 0.8 });
    };

    const rotateView = () => {
      viewRotation += 0.3;
      gsap.set(view, { rotation: viewRotation });
      rotationFrame = requestAnimationFrame(rotateView);
    };
    rotationFrame = requestAnimationFrame(rotateView);

    window.addEventListener("mousemove", onMouseMove);

    const bindCursorTargets = () => {
      const links = document.querySelectorAll("a, button, [data-cursor='link']");
      links.forEach((el) => {
        el.addEventListener("mouseenter", onLinkEnter);
        el.addEventListener("mouseleave", onLinkLeave);
      });

      const images = document.querySelectorAll("[data-cursor='view']");
      images.forEach((el) => {
        el.addEventListener("mouseenter", onImageEnter);
        el.addEventListener("mouseleave", onImageLeave);
      });

      return { links, images };
    };

    const { links, images } = bindCursorTargets();
    gsap.set(view, { opacity: 0, scale: 0.8, xPercent: -50, yPercent: -50 });

    const observer = new MutationObserver(() => {
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onLinkEnter);
        el.removeEventListener("mouseleave", onLinkLeave);
      });
      images.forEach((el) => {
        el.removeEventListener("mouseenter", onImageEnter);
        el.removeEventListener("mouseleave", onImageLeave);
      });
      bindCursorTargets();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rotationFrame);
      observer.disconnect();
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onLinkEnter);
        el.removeEventListener("mouseleave", onLinkLeave);
      });
      images.forEach((el) => {
        el.removeEventListener("mouseenter", onImageEnter);
        el.removeEventListener("mouseleave", onImageLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[10000]">
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[10001] h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[10000] h-[40px] w-[40px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white mix-blend-difference"
        style={{ willChange: "transform" }}
      />
      <div
        ref={viewRef}
        className="pointer-events-none fixed top-0 left-0 z-[10002] font-mono text-[9px] tracking-widest text-white mix-blend-difference"
        style={{ willChange: "transform" }}
      >
        VIEW
      </div>
    </div>
  );
}
