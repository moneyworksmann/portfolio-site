# Design: Altitude and pace

Home is a skydive; project pages are races. The skydive is a metaphor for scrolling the page, never a claim that Mann has jumped. He does run.

## Home (sky)
- Scroll is the fall: 13,000 ft (exit) → freefall through the experiments → canopy opens at 3,000 ft for the four rules → approach (work, school, teaching) → touchdown (contact).
- Altimeter: big dial on the hero photo, small one fixed bottom-left; both read one store (`src/lib/altStore.ts`), driven by `src/components/Skydive.tsx` from `data-alt` on each section.
- Sky colour blends `--sky-high` → `--sky-mid` → `--sky-low`; clouds move at different speeds; speed streaks show only in freefall.

## Project pages (track)
- Lane lines, a course bar with an elevation line and section markers (wide screens; a thin top bar elsewhere).
- Sections are miles: Setup, Result, Try it, The hard miles, Finish.
- Verdicts as race results: PR (held up), DNF (didn't hold up), Hit the wall (partly), On course (still running). The plain meaning is always shown next to the word.
- Running-watch readout: three real numbers from `readout` in `src/content/projects.ts`, counting up on load.

## Tokens
- Type: Barlow Condensed 700/800 (display, uppercase), Barlow 400–600 (body), IBM Plex Mono (numbers).
- Colour: track orange `--accent`, volt `--watch-volt` on the dark watch face, verdict pairs `--pr/--dnf/--wall/--on` with washes. Day and night themes in `globals.css`; components use tokens only.

## Rules
- Every number comes from a recorded run, `FACTS.md`, or the résumé. No invented metrics; quantum results are simulator-only and claim no advantage.
- Phone number never appears on the site. Animate transform and opacity only; reduced motion turns every animation off and the page reads the same.
- Résumé within one click from every page (nav), printable without leaving the page.
