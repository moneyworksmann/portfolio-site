"use client";
import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
}
const read = () => document.documentElement.dataset.theme ?? "light";

/** Day jump or night jump. Remembers the choice. */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "light");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" aria-label={`Switch to ${next === "dark" ? "night" : "day"} mode`} title={next === "dark" ? "Night mode" : "Day mode"}
      className="grid place-items-center w-11 h-11 rounded-full hover:bg-[color-mix(in_srgb,currentColor_12%,transparent)]"
      onClick={() => { document.documentElement.dataset.theme = next; try { localStorage.setItem("theme", next); } catch {} }}>
      {theme === "dark" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" strokeLinecap="round" /></svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" strokeLinejoin="round" /></svg>
      )}
    </button>
  );
}
