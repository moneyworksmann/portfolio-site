import { RACE, VERDICT_LABEL, type Verdict as V } from "@/content/projects";

/** Plain verdict, or the race word with its meaning (project pages). */
export default function Verdict({ v, race }: { v: V; race?: boolean }) {
  if (!race) return <span className={`stamp s-${v}`}>{VERDICT_LABEL[v]}</span>;
  return <span className={`stamp s-${v}`} title={RACE[v].meaning}>{RACE[v].word}<span className="sr-only">: {RACE[v].meaning}</span></span>;
}
