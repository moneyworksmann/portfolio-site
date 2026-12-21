import Link from "next/link";
import R from "@/content/resume.json";
import PrintButton from "./PrintButton";

export const metadata = { title: "Résumé" };

type Proj = { title: string; stack: string; when: string; points: string[] };
const PROJ = R.projects as Record<string, Proj>;

/** The résumé as a page, printable from the browser. Same source as the Word file. No phone number. */
export default function Resume() {
  const v = R.variants["data-ai"];
  return (
    <div className="wrap py-14 max-w-[880px]">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-10">
        <Link href="/" className="underline underline-offset-4 small">Back to the notebook</Link>
        <div className="flex gap-3"><a className="btn btn-outline" href="/Mann-Patel-Resume.pdf">Download PDF</a><PrintButton /></div>
      </div>
      <div className="panel p-6 md:p-12">
        <header>
          <h1 className="text-[36px] font-semibold tracking-tight leading-none">{R.name}</h1>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 small muted">{R.contact.map((c) => <li key={c}>{c}</li>)}</ul>
        </header>
        <Sec title="Education">
          {R.education.map((e) => (
            <div key={e.degree} className="mb-3">
              <Row a={e.school} b={e.where} />
              <Row a={e.degree} b={e.when} muted />
            </div>
          ))}
          <p className="small"><span className="muted">Coursework:</span> {R.coursework}</p>
        </Sec>
        <Sec title="Experience">
          {R.experience.map((e) => (
            <div key={e.org} className="mb-5">
              <Row a={e.org} b={e.where} />
              <Row a={e.role} b={e.when} muted />
              <ul className="mt-2 list-disc pl-5 small space-y-1">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </Sec>
        <Sec title="Projects">
          {v.projects.map((k) => PROJ[k]).filter((p) => p.points.length).map((p) => (
            <div key={p.title} className="mb-5">
              <Row a={p.title} b={p.when} />
              <p className="small muted">{p.stack}</p>
              <ul className="mt-2 list-disc pl-5 small space-y-1">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </Sec>
        <Sec title="Skills">
          {v.skills.map(([k, s]) => <p key={k} className="small"><span className="font-medium">{k}:</span> {s}</p>)}
        </Sec>
      </div>
    </div>
  );
}

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-9"><h2 className="font-semibold pb-2 mb-4" style={{ borderBottom: "1px solid var(--rule)" }}>{title}</h2>{children}</section>;
}
function Row({ a, b, muted }: { a: string; b: string; muted?: boolean }) {
  return <div className={`flex flex-wrap justify-between gap-x-4 ${muted ? "small muted" : "font-medium"}`}><span>{a}</span><span className={muted ? "" : "small muted font-normal"}>{b}</span></div>;
}
