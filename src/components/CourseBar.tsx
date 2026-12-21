"use client";
import { useEffect, useState } from "react";

/**
 * The race course for an entry page: an elevation line with a marker per section and a runner
 * that moves with the scroll. Vertical on wide screens, a thin bar across the top on phones.
 */
export default function CourseBar({ marks }: { marks: { id: string; label: string }[] }) {
  const [p, setP] = useState(0);
  const [active, setActive] = useState(marks[0]?.id);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setP(max > 0 ? Math.min(1, scrollY / max) : 0);
        let cur = marks[0]?.id;
        for (const m of marks) { const el = document.getElementById(m.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.45) cur = m.id; }
        setActive(cur);
      });
    };
    addEventListener("scroll", on, { passive: true }); on();
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [marks]);

  const H = 360;
  // A gentle elevation profile: hills between the markers.
  const path = Array.from({ length: 41 }, (_, i) => { const y = (i / 40) * H; const x = 14 + Math.sin(i * 0.7) * 6 + Math.sin(i * 0.23) * 4; return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
  const ry = p * H, rx = 14 + Math.sin((ry / H) * 40 * 0.7) * 6 + Math.sin((ry / H) * 40 * 0.23) * 4;

  return (
    <>
      <div className="no-print 2xl:hidden fixed top-0 inset-x-0 h-1 z-50" style={{ background: "var(--lane)" }} aria-hidden>
        <div className="h-full" style={{ width: `${p * 100}%`, background: "var(--accent)" }} />
      </div>
      <nav className="course no-print hidden 2xl:block" aria-label="Sections of this entry">
        <div className="relative" style={{ height: H, width: 150 }}>
          <svg width="32" height={H} className="absolute left-0 top-0 overflow-visible" aria-hidden>
            <path d={path} fill="none" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
            <path d={path} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${H * 1.2}`} strokeDashoffset={`${H * 1.2 * (1 - p)}`} />
            <circle cx={rx} cy={ry} r="7" fill="var(--accent)" stroke="var(--bg)" strokeWidth="3" />
          </svg>
          <ol>
            {marks.map((m, i) => {
              const top = (i / Math.max(1, marks.length - 1)) * H;
              const on = m.id === active;
              return (
                <li key={m.id} className="absolute left-8" style={{ top: top - 11 }}>
                  <a href={`#${m.id}`} className={`tiny no-underline px-2 py-0.5 rounded-full ${on ? "font-semibold" : "muted"}`} style={on ? { background: "var(--accent)", color: "var(--accent-ink)" } : undefined} aria-current={on ? "true" : undefined}>{m.label}</a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
