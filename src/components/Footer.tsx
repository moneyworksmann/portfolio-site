import Link from "next/link";
import { ME } from "@/content/site";

export default function Footer() {
  return (
    <footer className="no-print" style={{ borderTop: "1px solid var(--line)", background: "var(--bg)" }}>
      <div className="wrap py-10 grid gap-6 sm:grid-cols-[1fr_auto] items-end">
        <div>
          <p className="font-[family-name:var(--font-display)] font-extrabold uppercase text-[22px]">Mann Patel</p>
          <p className="tiny muted mt-1 max-w-[60ch]">Every figure here comes from a recorded run or the résumé, and demos are labeled as recordings. The skydive is a metaphor for the page, not a claim.</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 small">
          <li><a className="underline underline-offset-4" href={`mailto:${ME.email}`}>Email</a></li>
          <li><a className="underline underline-offset-4" href={ME.linkedin}>LinkedIn</a></li>
          <li><a className="underline underline-offset-4" href={ME.github}>GitHub</a></li>
          <li><Link className="underline underline-offset-4" href="/writing">Writing</Link></li>
        </ul>
      </div>
    </footer>
  );
}
