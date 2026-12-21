"use client";
import { useSyncExternalStore } from "react";
import { altStore } from "@/lib/altStore";

/** An altimeter face. Large in the hero, small in the corner; both read the same altitude. */
export default function Dial({ size = 46, big = false, fluid = false }: { size?: number; big?: boolean; fluid?: boolean }) {
  const { ft } = useSyncExternalStore(altStore.subscribe, altStore.get, altStore.get);
  const c = size / 2, r = c - (big ? 6 : 2);
  const ang = (d: number) => (d * Math.PI) / 180;
  const needle = -135 + 270 * (ft / 13000);
  return (
    <svg width={fluid ? "100%" : size} height={fluid ? "100%" : size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="block">
      <circle cx={c} cy={c} r={r} fill={big ? "color-mix(in srgb, var(--sky-high) 55%, transparent)" : "none"} stroke="currentColor" strokeOpacity=".3" strokeWidth={big ? 3 : 2} />
      {Array.from({ length: 14 }, (_, i) => {
        const a = ang(-135 + (270 / 13) * i), r1 = r * (big ? 0.78 : 0.72), r2 = r * 0.92;
        return (
          <g key={i}>
            <line x1={c + Math.sin(a) * r1} y1={c - Math.cos(a) * r1} x2={c + Math.sin(a) * r2} y2={c - Math.cos(a) * r2} stroke="currentColor" strokeOpacity=".7" strokeWidth={big ? 3 : 1.5} />
            {big && <text x={c + Math.sin(a) * r * 0.62} y={c - Math.cos(a) * r * 0.62} textAnchor="middle" dominantBaseline="central" fill="currentColor" fillOpacity=".75" style={{ font: `500 ${size * 0.045}px var(--font-mono)` }}>{i}</text>}
          </g>
        );
      })}
      {big && <path d={`M ${c + Math.sin(ang(-135)) * r * 0.92} ${c - Math.cos(ang(-135)) * r * 0.92} A ${r * 0.92} ${r * 0.92} 0 0 1 ${c + Math.sin(ang(-135 + 270 * (3 / 13))) * r * 0.92} ${c - Math.cos(ang(-135 + 270 * (3 / 13))) * r * 0.92}`} fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" />}
      <line x1={c} y1={c} x2={c + Math.sin(ang(needle)) * r * 0.8} y2={c - Math.cos(ang(needle)) * r * 0.8} stroke="var(--accent)" strokeWidth={big ? 6 : 2.5} strokeLinecap="round" />
      <circle cx={c} cy={c} r={big ? 10 : 2.5} fill="currentColor" />
    </svg>
  );
}
