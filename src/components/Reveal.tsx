"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Slides a heading in from the left as it reaches the screen, like a runner coming past. Visible without script. */
export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const t = gsap.fromTo(ref.current, { x: -60, opacity: 0, skewX: -6 }, { x: 0, opacity: 1, skewX: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 90%" } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return <div ref={ref}>{children}</div>;
}
