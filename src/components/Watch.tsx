"use client";
import { useEffect, useRef } from "react";

/** A running-watch face: three numbers that count up when the page opens. */
export default function Watch({ items }: { items: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-v]") ?? []);
    const t0 = performance.now(), dur = 900;
    let raf = 0;
    const parts = els.map((el) => {
      const s = el.dataset.v!; const m = s.match(/-?[\d,]*\.?\d+/);
      if (!m) return null;
      const num = parseFloat(m[0].replace(/,/g, "")), dec = (m[0].split(".")[1] ?? "").length, comma = m[0].includes(",");
      return { el, s, m: m[0], num, dec, comma };
    });
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      parts.forEach((x) => {
        if (!x) return;
        const v = x.num * e;
        const txt = x.comma ? v.toLocaleString("en-US", { minimumFractionDigits: x.dec, maximumFractionDigits: x.dec }) : v.toFixed(x.dec);
        x.el.textContent = x.s.replace(x.m, txt);
      });
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={ref} className="watch p-6 md:p-8 grid grid-cols-3 gap-4" role="group" aria-label="Key numbers">
      {items.map(([l, v]) => (
        <div key={l} className="min-w-0">
          <p className="v" data-v={v} aria-label={v}>{v}</p>
          <p className="l tiny mt-2">{l}</p>
        </div>
      ))}
    </div>
  );
}
