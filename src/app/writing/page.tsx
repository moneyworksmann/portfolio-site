import Link from "next/link";
import { listPosts, fmtDate } from "@/lib/posts";

export const metadata = { title: "Writing" };

export default function Writing() {
  const posts = listPosts();
  return (
    <section className="wrap py-20">
      <div className="pb-12">
        <h1 className="h1">Writing</h1>
        <p className="mt-6 max-w-[60ch] muted">Short notes on markets and the economy: what happened, why it matters, and what I&apos;d watch next. Sources are linked in every post.</p>
      </div>
      <ul className="pb-8">
        {posts.map((p) => (
          <li key={p.slug} style={{ borderTop: "1px solid var(--rule)" }}>
            <Link href={`/writing/${p.slug}`} className="group grid md:grid-cols-[180px_1fr] gap-x-6 gap-y-1 py-7">
              <span className="mono small muted pt-2">{fmtDate(p.date)}</span>
              <span>
                <span className="text-[clamp(22px,2.6vw,30px)] font-medium tracking-tight group-hover:underline underline-offset-4">{p.title}</span>
                {p.dek && <span className="block mt-1 muted max-w-[64ch]">{p.dek}</span>}
              </span>
            </Link>
          </li>
        ))}
        {posts.length === 0 && <li className="muted">No posts yet. Notes on markets will appear here once each claim is sourced.</li>}
      </ul>
    </section>
  );
}
