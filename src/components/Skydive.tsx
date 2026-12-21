"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { altStore } from "@/lib/altStore";
import Dial from "./Dial";

/**
 * Drives the home page's fall. Sections carry data-alt (feet at their top edge); the
 * altimeter interpolates between them as you scroll. It also shifts the sky colour,
 * moves the clouds, runs speed streaks in freefall and opens the canopy.
 * Content never depends on this: with scripting off or reduced motion, the page reads the same.
 */
type Phase = "exit" | "freefall" | "canopy" | "landed";

const STOPS = ["--sky-high", "--sky-mid", "--sky-low"] as const;
const LABEL: Record<Phase, string> = { exit: "Door open", freefall: "Freefall", canopy: "Canopy open", landed: "Landed" };
const SPEED: Record<Phase, number> = { exit: 0, freefall: 120, canopy: 18, landed: 0 };

function hexToRgb(h: string) {
  const m = h.trim().replace("#", "");
  const n = parseInt(m.length === 3 ? m.split("").map((c) => c + c).join("") : m, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export default function Skydive() {
  const [alt, setAlt] = useState(13000);
  const [phase, setPhase] = useState<Phase>("exit");
  const colors = useRef<number[][]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const sky = document.querySelector<HTMLElement>("[data-sky]");
    const readColors = () => {
      const cs = getComputedStyle(root);
      colors.current = STOPS.map((v) => hexToRgb(cs.getPropertyValue(v)));
    };
    readColors();
    const themeObs = new MutationObserver(() => { readColors(); onScroll(); });
    themeObs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clouds = Array.from(document.querySelectorAll<HTMLElement>("[data-cloud]"));
    let raf = 0;

    function anchors() {
      const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-alt]"));
      const pts = secs.map((s) => ({ y: s.getBoundingClientRect().top + scrollY, ft: Number(s.dataset.alt) }));
      pts.push({ y: document.documentElement.scrollHeight - innerHeight, ft: 0 });
      return pts;
    }
    let pts = anchors();

    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY;
        let ft = pts[0].ft;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          if (y >= a.y && y <= b.y) { ft = a.ft + (b.ft - a.ft) * ((y - a.y) / Math.max(1, b.y - a.y)); break; }
          if (y > b.y) ft = b.ft;
        }
        ft = Math.max(0, Math.round(ft / 10) * 10);
        const p: Phase = ft <= 30 ? "landed" : ft <= 3000 ? "canopy" : ft < 12900 ? "freefall" : "exit";
        setAlt(ft); setPhase(p);
        altStore.set({ ft, label: LABEL[p], speed: SPEED[p] });

        // Sky: high (13k) -> mid (7k) -> low (2k and below)
        const c = colors.current;
        if (c.length === 3 && sky) {
          const rgb = ft >= 7000 ? mix(c[1], c[0], (ft - 7000) / 6000) : mix(c[2], c[1], Math.max(0, (ft - 2000) / 5000));
          sky.style.setProperty("--sky-now", `rgb(${rgb.join(",")})`);
        }
        root.style.setProperty("--streak-o", p === "freefall" && !reduce ? "1" : "0");
        root.style.setProperty("--streak-s", p === "freefall" ? ".6s" : "2.4s");
        if (!reduce) clouds.forEach((el) => { el.style.transform = `translate3d(0, ${-(y * Number(el.dataset.cloud))}px, 0)`; });
      });
    }
    const onResize = () => { pts = anchors(); onScroll(); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    onScroll();

    const ctx = gsap.context(() => {
      if (reduce) return;
      // Experiments rush up past you in freefall.
      ScrollTrigger.batch("[data-rush]", {
        start: "top 92%",
        onEnter: (els) => gsap.fromTo(els, { y: 90, opacity: 0, rotate: () => gsap.utils.random(-2, 2) }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });
      // The canopy opens as its section arrives.
      gsap.fromTo("[data-canopy]", { scaleX: 0.08, scaleY: 0.3, opacity: 0.4, transformOrigin: "50% 100%" },
        { scaleX: 1, scaleY: 1, opacity: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: "[data-canopy-zone]", start: "top 85%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo("[data-touchdown]", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: "[data-touchdown]", start: "top 85%" } });
    });
    // Layout shifts (fonts, demo images) move the anchors.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); themeObs.disconnect(); ro.disconnect(); ctx.revert(); cancelAnimationFrame(raf); root.style.removeProperty("--streak-o"); };
  }, []);

  const speed = SPEED[phase];
  const label = LABEL[phase];

  return (
    <>
      <div className="streaks" aria-hidden>
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.13) % 1.4}s`, height: 60 + ((i * 53) % 120) }} />
        ))}
      </div>
      <div className="alti no-print" data-hidden={phase === "exit" ? "" : undefined} role="status" aria-live="off" aria-label={`Altitude ${alt.toLocaleString()} feet, ${label}`}>
        <Dial size={46} />
        <div className="leading-tight">
          <p className="mono text-[17px] font-medium">{alt.toLocaleString()} ft</p>
          <p className="tiny" style={{ color: "var(--on-sky-muted)" }}>{label}{speed ? <>, <span className="mono">{speed} mph</span></> : null}</p>
        </div>
      </div>
    </>
  );
}
