import Link from "next/link";
import { notFound } from "next/navigation";
import Demo from "@/components/demos/Demo";
import Verdict from "@/components/Verdict";
import Watch from "@/components/Watch";
import CourseBar from "@/components/CourseBar";
import Reveal from "@/components/Reveal";
import QuantumResults from "@/components/QuantumResults";
import { PAGED, RACE, getProject, fmtMonth } from "@/content/projects";
import { loadDemo } from "@/lib/data";

export const generateStaticParams = () => PAGED.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  return { title: p?.title ?? "Entry", description: p?.question };
}

/** One project as a race report: the start line, the splits, the result and the bad miles. */
export default async function Entry({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.page) notFound();
  const i = PAGED.findIndex((x) => x.slug === slug);
  const next = PAGED[(i + 1) % PAGED.length];
  const data = loadDemo(slug);
  const isQuantum = slug === "quantum-finance";
  const hasDemo = Boolean(data) || isQuantum;

  const marks = [
    { id: "start", label: "Start" },
    { id: "setup", label: "Mile 1: setup" },
    ...(p.findings.length ? [{ id: "result", label: "Mile 2: result" }] : []),
    ...(hasDemo ? [{ id: "demo", label: "Try it" }] : []),
    ...(p.broke.length ? [{ id: "wall", label: "The hard miles" }] : []),
    { id: "finish", label: "Finish" },
  ];

  return (
    <article className="track">
      <CourseBar marks={marks} />

      <header id="start" className="lanes" style={{ borderBottom: "1px solid var(--line)" }}>
        <div className="wrap pt-12 md:pt-16 pb-16">
          <p className="small"><Link href="/work" className="underline underline-offset-4">All races</Link> <span className="muted">/ {p.area}, {fmtMonth(p.date)}</span></p>
          <Reveal><h1 className="h1 mt-8 max-w-[14ch]">{p.title}</h1></Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start">
            <div className="panel p-6 md:p-8">
              <p className="muted small">The question at the start line</p>
              <p className="mt-2 text-[clamp(22px,2.3vw,28px)] leading-snug font-semibold">{p.question}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Verdict v={p.verdict} race />
                <span className="small muted">{RACE[p.verdict].meaning}</span>
              </div>
              <p className="mt-5 prose">{p.answer}</p>
            </div>
            {p.readout && <Watch items={p.readout} />}
          </div>
        </div>
      </header>

      <section id="setup" className="wrap py-20 scroll-mt-20">
        <Reveal><h2 className="h2">Mile 1: setup</h2></Reveal>
        <Splits items={p.setup} />
      </section>

      {p.findings.length > 0 && (
        <section id="result" className="py-20 scroll-mt-20" style={{ background: "var(--surface)", borderBlock: "1px solid var(--line)" }}>
          <div className="wrap">
            <Reveal><h2 className="h2">Mile 2: result</h2></Reveal>
            <Splits items={p.findings} />
          </div>
        </section>
      )}

      {hasDemo && (
        <section id="demo" className="wrap py-20 scroll-mt-20">
          <Reveal><h2 className="h2">{isQuantum ? "The recorded runs" : "Try it on the recorded run"}</h2></Reveal>
          <div className="mt-8">{isQuantum ? <QuantumResults /> : <Demo slug={slug} data={data} />}</div>
        </section>
      )}

      {p.broke.length > 0 && (
        <section id="wall" className="wrap py-20 scroll-mt-20">
          <div className="panel p-7 md:p-10" style={{ borderLeft: "6px solid var(--dnf)" }}>
            <Reveal><h2 className="h2">The hard miles</h2></Reveal>
            <p className="muted mt-3">What broke, or what the data can&apos;t support.</p>
            <ul className="mt-6 space-y-4 prose">{p.broke.map((b) => <li key={b} className="pl-5 relative"><span aria-hidden className="absolute left-0 top-[11px] w-2 h-2 rounded-full" style={{ background: "var(--dnf)" }} />{b}</li>)}</ul>
          </div>
        </section>
      )}

      <section id="finish" className="scroll-mt-20" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap py-16">
          <p className="small muted">Gear</p>
          <ul className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="mono tiny px-3 py-1 rounded-full" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>{s}</li>)}</ul>
          <nav className="mt-14 flex flex-wrap items-end justify-between gap-6" aria-label="Next entry">
            <Link href={`/work/${next.slug}`} className="group no-underline">
              <span className="small muted">Next race</span>
              <span className="block h2 group-hover:underline underline-offset-8 decoration-2">{next.title}</span>
            </Link>
            <Link href="/work" className="btn btn-outline">All races</Link>
          </nav>
        </div>
      </section>
    </article>
  );
}

function Splits({ items }: { items: string[] }) {
  return (
    <ol className="mt-8" style={{ borderTop: "1px solid var(--line)" }}>
      {items.map((x, i) => (
        <li key={x} className="split-row grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-5 px-2" style={{ borderBottom: "1px solid var(--line)" }}>
          <span className="mono small" style={{ color: "var(--accent)" }}>Split {i + 1}</span>
          <span className="prose">{x}</span>
        </li>
      ))}
    </ol>
  );
}
