import NotebookIndex from "@/components/NotebookIndex";
import { PROJECTS, RACE, fmtMonth } from "@/content/projects";
import { hasDemo } from "@/lib/data";

export const metadata = { title: "Work" };

export default function Work() {
  const entries = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date)).map((p) => ({ ...p, month: fmtMonth(p.date) }));
  const demos = PROJECTS.filter((p) => hasDemo(p.slug)).map((p) => p.slug);
  return (
    <div className="track">
      <section className="lanes" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="wrap pt-16 pb-14">
          <h1 className="h1 max-w-[12ch]">Every race I&apos;ve run</h1>
          <p className="lede muted mt-6 max-w-[48ch]">Each project is an experiment with a result, including the ones that didn&apos;t finish.</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 small">
            {Object.entries(RACE).map(([k, r]) => <li key={k}><span className={`stamp s-${k}`}>{r.word}</span> <span className="muted">{r.meaning.split(":")[1] ?? r.meaning}</span></li>)}
          </ul>
        </div>
      </section>
      <section className="wrap py-14"><NotebookIndex entries={entries} demos={demos} /></section>
    </div>
  );
}
