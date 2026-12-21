"use client";
import Link from "next/link";
import { useState } from "react";
import type { Area, Project } from "@/content/projects";
import Verdict from "./Verdict";

const AREAS: ("All" | Area)[] = ["All", "Markets", "Quantum", "Data", "AI agents"];

/** Every race, newest first, filterable by area. Rows without a write-up aren't links. */
export default function NotebookIndex({ entries, demos }: { entries: (Project & { month: string })[]; demos: string[] }) {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const shown = entries.filter((e) => area === "All" || e.area === area);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by area">
        {AREAS.map((a) => (
          <button key={a} type="button" className="chip" aria-pressed={area === a} onClick={() => setArea(a)}>
            {a} <span className="mono tiny opacity-70">{a === "All" ? entries.length : entries.filter((e) => e.area === a).length}</span>
          </button>
        ))}
      </div>
      <ol className="mt-8" style={{ borderTop: "1px solid var(--line)" }} aria-live="polite">
        {shown.map((e) => {
          const body = (
            <div className="grid gap-x-8 gap-y-2 py-6 px-2 md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.1fr)_auto] items-start">
              <span className="mono tiny muted pt-2">{e.month}</span>
              <div>
                <p className="h3">{e.title}</p>
                <p className="small muted mt-1">{e.area}{demos.includes(e.slug) ? ", with a demo" : ""}</p>
              </div>
              <p className="small">{e.question}</p>
              <div className="flex md:justify-end"><Verdict v={e.verdict} race /></div>
            </div>
          );
          return (
            <li key={e.slug} style={{ borderBottom: "1px solid var(--line)" }}>
              {e.page ? <Link href={`/work/${e.slug}`} className="split-row block no-underline rounded-md">{body}</Link> : body}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
