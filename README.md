# The Museum of Possible Lives

An interactive showcase site for the Flowstep mobile prototype, built as a
premium single-page experience: a dark, cinematic "museum" that frames a
fully-navigable iPhone mockup of the prototype at its center.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. (First build needs internet access once, to fetch
and self-host the Google Fonts — Fraunces, Inter, IBM Plex Mono — via
`next/font/google`. After that they're bundled locally, no runtime calls to
Google.)

## Deploy

Push to a Git repo and import into Vercel with defaults — zero config needed.
Or from this folder:

```bash
npx vercel
```

## How the prototype viewer works

The 14 exported Flowstep screens (`public/screens/screen_01.png` …
`screen_14.png`) are treated as one route each, in `lib/screens.ts`, in the
order a visitor walks the museum: Welcome → Threshold → Wing of Lives → a
sample life → the Hallway → the Architect's exhibits → an exhibit detail →
the life timeline → the memory gallery → the listening room → the curator's
note → the current-life room → the forbidden room → the farewell screen.

Each screen keeps its **native 402×874 export size** as its viewport, so
screens taller than one phone page (the Hallway, the Wing of Lives, the
exhibit list, etc.) scroll internally exactly the way they would in a real
app — no cropping, no distortion.

Navigation is a deliberate "guided visit" model rather than pixel-hunting for
the exact tap target on a flattened screenshot: a slim bronze control bar
(prev / progress dots / next) sits at the bottom of the phone like a museum
audio guide, plus the **Watch Walkthrough** button on the hero auto-advances
through every room on a timer. This was the honest choice given the input —
a single flattened image per screen, not layered Figma hotspots — and it
reads as an intentional interaction rather than a limitation.

**If you can export individual hotspot coordinates (or the original Figma
frames) for each screen**, I can wire up true per-element tap targets — e.g.
tapping a specific exhibit card in the Hallway jumps straight to that
exhibit's detail screen instead of following the linear tour order.

## Structure

```
app/
  layout.tsx        fonts, metadata, viewport
  page.tsx           assembles Hero + background + phone exhibit
  globals.css
components/
  MuseumBackground.tsx   dust particles, drifting spotlights, vignette
  Hero.tsx
  PhoneFrame.tsx         iPhone chassis + floating animation
  PrototypeViewer.tsx    screen transitions, scroll, tour controls
  BronzePlaque.tsx       museum-label caption under the phone
lib/
  screens.ts             screen data / route order
public/screens/          the 14 cropped Flowstep exports
```
