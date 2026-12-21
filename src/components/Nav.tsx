"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

/** Top bar. Over the sky on the home page, solid everywhere else. */
export default function Nav() {
  const home = usePathname() === "/";
  return (
    <header className={`no-print ${home ? "absolute" : "sticky"} top-0 inset-x-0 z-40`}
      style={home ? { color: "var(--on-sky)" } : { background: "var(--bg)", borderBottom: "1px solid var(--line)" }}>
      <nav className="wrap flex items-center justify-between gap-3 h-[72px]" aria-label="Main">
        <Link href="/" className="font-[family-name:var(--font-display)] font-extrabold uppercase text-[26px] leading-none no-underline tracking-tight">Mann Patel</Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/work" className="hidden sm:inline-flex px-3 py-2 rounded-full hover:underline underline-offset-4">Work</Link>
          <Link href="/#career" className="hidden sm:inline-flex px-3 py-2 rounded-full hover:underline underline-offset-4">Career</Link>
          <Link href="/resume" className="px-3 py-2 rounded-full hover:underline underline-offset-4">Résumé</Link>
          <ThemeToggle />
          <Link href="/#contact" className="btn !min-h-[42px] !px-5 !text-[16px]">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
