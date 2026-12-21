import Link from "next/link";
import { ME, EDUCATION, EXPERIENCE, TEACHING } from "@/content/site";
import { PROJECTS, VERDICT_LABEL, fmtMonth } from "@/content/projects";
import Skydive from "@/components/Skydive";
import PrintResume from "@/components/PrintResume";
import Image from "next/image";
import HeroDial from "@/components/HeroDial";

const RULES = [
  { rule: "Only use what I'd have known on the day.", proof: "QuantFlow keeps delisted stocks in its history; SkyFuel throws an error if a feature known after dispatch sneaks in.", href: "/work/quantflow" },
  { rule: "Charge every trade, and wait before filling it.", proof: "A two-day fill delay cost QuantFlow 1.8 points of CAGR. The site shows the worse number.", href: "/work/quantflow" },
  { rule: "Test on something the model hasn't seen.", proof: "SkyFuel's plain XGBoost: 4.3% error on familiar routes, 64.3% on a new one.", href: "/work/skyfuel-ai" },
  { rule: "Say when the data is synthetic.", proof: "The credit-risk loans are generated, and the write-up says the effects were planted.", href: "/work/credit-risk-sql" },
];

// Cloud blobs: position, size and how fast they rush past (multiples of scroll speed).
const CLOUDS = [
  { top: "8%", left: "-6%", w: 420, h: 140, s: 0.35 }, { top: "22%", left: "62%", w: 520, h: 170, s: 0.55 },
  { top: "41%", left: "12%", w: 360, h: 120, s: 0.8 }, { top: "58%", left: "70%", w: 460, h: 150, s: 0.45 },
  { top: "74%", left: "-4%", w: 540, h: 180, s: 0.6 }, { top: "88%", left: "48%", w: 380, h: 130, s: 0.3 },
];

export default function Home() {
  const sorted = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Skydive />
      <div data-sky className="sky on-sky overflow-hidden">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          {CLOUDS.map((c, i) => <span key={i} data-cloud={c.s} className="cloud" style={{ top: c.top, left: c.left, width: c.w, height: c.h }} />)}
        </div>

        {/* 13,000 ft: the exit */}
        <section data-alt="13000" className="relative z-10 wrap min-h-[100svh] grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] pt-28 pb-16">
          <div>
          <p className="lede sky-muted">13,000 feet. Door open.</p>
          <h1 className="display mt-4">Mann{" "}<br />Patel</h1>
          <p className="lede mt-6 max-w-[30ch]">{ME.headline.replace(".", "")} and keep only what lands.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#freefall" className="btn">Jump in</a>
            <Link href="/resume" className="btn btn-outline">Résumé</Link>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-3 max-w-[520px] small">
            <div><dt className="sky-muted">Studying</dt><dd>B.S. Finance and Accounting, Rutgers, Dec 2026</dd></div>
            <div><dt className="sky-muted">Next</dt><dd>M.S. Quantitative Finance, from Jan 2027</dd></div>
          </dl>
          </div>
          <figure className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] mx-auto lg:mr-0">
            <Image src="/img/mann.jpg" alt="Mann Patel" width={640} height={800} priority sizes="(min-width: 1024px) 420px, 360px"
              className="w-full h-auto rounded-[28px] block" style={{ border: "1px solid color-mix(in srgb, var(--on-sky) 25%, transparent)" }} />
            <div className="absolute -left-6 -bottom-8 w-[150px] lg:w-[180px]" style={{ color: "var(--on-sky)" }}><HeroDial /></div>
          </figure>
        </section>

        {/* 12,000 to 3,000 ft: freefall through the experiments */}
        <section id="freefall" data-alt="12000" className="relative z-10 wrap py-24 scroll-mt-0">
          <h2 className="h1 max-w-[12ch]">Freefall: {sorted.length} experiments</h2>
          <p className="lede sky-muted mt-6 max-w-[46ch]">Each one starts with a question. Some answers were no. Those stay in, because the no is the useful part.</p>
          <ol className="mt-14 grid gap-5 md:grid-cols-2">
            {sorted.map((p, i) => {
              const first = p.readout?.[0];
              const card = (
                <div className="sky-card h-full p-6 md:p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="mono tiny sky-muted">{fmtMonth(p.date)}, {p.area}</span>
                    <span className={`stamp s-${p.verdict}`}>{VERDICT_LABEL[p.verdict]}</span>
                  </div>
                  <h3 className="h3 mt-4">{p.title}</h3>
                  <p className="mt-2 sky-muted">{p.question}</p>
                  {first && p.verdict !== "open" && (
                    <p className="mt-auto pt-5 flex items-baseline gap-3"><span className="font-[family-name:var(--font-display)] font-extrabold text-[34px] leading-none">{first[1]}</span><span className="tiny sky-muted">{first[0]}</span></p>
                  )}
                </div>
              );
              return (
                <li key={p.slug} data-rush className={i === 0 ? "md:col-span-2" : ""}>
                  {p.page ? <Link href={`/work/${p.slug}`} className="block h-full no-underline rounded-[18px]" aria-label={`${p.title}: read the entry`}>{card}</Link> : card}
                </li>
              );
            })}
          </ol>
        </section>

        {/* 3,000 ft: canopy open. Slow down, check the work. */}
        <section data-alt="3000" data-canopy-zone className="relative z-10 wrap py-24">
          <svg data-canopy viewBox="0 0 320 150" className="w-[220px] md:w-[300px] mx-auto block" aria-hidden>
            {Array.from({ length: 7 }, (_, i) => {
              const x0 = 20 + i * 40, x1 = x0 + 40, lift = (k: number) => 40 - Math.sin((k / 280) * Math.PI) * 30;
              return <path key={i} d={`M${x0} ${lift(x0 - 20)} Q ${x0 + 20} ${lift(x0) - 14} ${x1} ${lift(x1 - 20)} L ${x1} ${lift(x1 - 20) + 14} Q ${x0 + 20} ${lift(x0) + 2} ${x0} ${lift(x0 - 20) + 14} Z`} fill={i % 2 ? "var(--canopy-2)" : "var(--canopy)"} />;
            })}
            {[20, 80, 140, 180, 240, 300].map((x) => <line key={x} x1={x} y1={x === 20 || x === 300 ? 54 : 50} x2="160" y2="132" stroke="var(--on-sky)" strokeOpacity=".55" strokeWidth="1" />)}
            <circle cx="160" cy="136" r="6" fill="var(--on-sky)" />
          </svg>
          <h2 className="h1 text-center mt-10 max-w-[14ch] mx-auto">Canopy open. Check the work.</h2>
          <p className="lede sky-muted text-center mt-6 max-w-[44ch] mx-auto">Speed is fun. Landing safely takes rules. These four keep a backtest from flattering me.</p>
          <ol className="mt-14 grid gap-5 md:grid-cols-2">
            {RULES.map((r) => (
              <li key={r.rule} className="sky-card p-7">
                <p className="h3">{r.rule}</p>
                <p className="mt-3 sky-muted">{r.proof}</p>
                <Link href={r.href} className="inline-block mt-4 small underline underline-offset-4">See the entry</Link>
              </li>
            ))}
          </ol>
        </section>

        {/* 1,500 ft: on approach. Who I am, where I've worked, what I teach. */}
        <section id="career" data-alt="1500" className="relative z-10 wrap py-24 scroll-mt-20">
          <h2 className="h1 max-w-[12ch]">On approach</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="h3">Work</h3>
              <ul className="mt-6 space-y-7">
                {EXPERIENCE.map((e) => (
                  <li key={e.org} className="pl-5" style={{ borderLeft: "2px solid var(--accent)" }}>
                    <p className="font-semibold text-[20px]">{e.role}</p>
                    <p className="small sky-muted">{e.org}, {e.where}. <span className="mono">{e.when}</span></p>
                    <ul className="mt-2 space-y-1 small">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  </li>
                ))}
              </ul>
              <h3 className="h3 mt-12">School</h3>
              <ul className="mt-6 space-y-6">
                {EDUCATION.map((e) => (
                  <li key={e.degree} className="pl-5" style={{ borderLeft: "2px solid var(--on-sky-muted)" }}>
                    <p className="font-semibold text-[20px]">{e.degree}</p>
                    <p className="small sky-muted">{e.school}, {e.where}{e.note ? `. ${e.note}` : ""}. <span className="mono">{e.when}</span></p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="h3">Teaching</h3>
              <p className="mt-3 sky-muted max-w-[46ch]">I&apos;d rather explain it than hide it. Small groups, worked problems, and plain-English write-ups.</p>
              <ul className="mt-6 space-y-4">
                {TEACHING.map((t) => (
                  <li key={t.what} className="sky-card p-5">
                    <p className="font-semibold">{t.what}</p>
                    <p className="small sky-muted">{t.where}. <span className="mono">{t.when}</span></p>
                    <p className="small mt-2">{t.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <div aria-hidden className="relative z-10 h-40" style={{ background: "linear-gradient(to bottom, transparent, var(--horizon) 70%, var(--ground))" }} />
      </div>

      {/* 0 ft: touchdown */}
      <section id="contact" data-alt="200" className="ground scroll-mt-0">
        <div data-touchdown className="wrap py-28 grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-end">
          <div>
            <p className="lede sky-muted">Touchdown.</p>
            <h2 className="display mt-3 max-w-[9ch]">Let&apos;s talk.</h2>
            <p className="lede mt-6 max-w-[40ch]">Open to 2027 roles in data, AI and quantitative finance.</p>
          </div>
          <div className="space-y-5">
            <a className="btn w-full sm:w-auto" href={`mailto:${ME.email}`}>Email me</a>
            <ul className="space-y-3 text-[18px]">
              <li><a className="underline underline-offset-4" href={ME.linkedin}>{ME.linkedinLabel}</a></li>
              <li><a className="underline underline-offset-4" href={ME.github}>{ME.githubLabel}</a></li>
              <li><PrintResume className="underline underline-offset-4" /></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
