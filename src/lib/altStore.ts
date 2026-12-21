/** Tiny shared store for the current altitude, so the hero dial and the corner altimeter agree. */
type S = { ft: number; label: string; speed: number };
let state: S = { ft: 13000, label: "Door open", speed: 0 };
const subs = new Set<() => void>();
export const altStore = {
  get: () => state,
  set(s: S) { if (s.ft === state.ft && s.label === state.label) return; state = s; subs.forEach((f) => f()); },
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
};
