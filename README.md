# NZSA 2026 — The new iNZight is in sight

**Presenter:** Tom Elliott · **Slot:** ~15 minutes

Over the last decade and a half, \textbf{iNZight} has been used throughout statistics education in New Zealand and elsewhere around the world. In recent years, it has faced successive challenges that have made it increasingly difficult to support. Over the past couple of years, I have been working on a successor. This talk will preview the next generation of \textbf{iNZight}, and give a brief overview of the technology behind it.


***

[[ Note: the below is old, to be ignore, but may be useful for more formal abstracts later. ]]

Over the last decade and a half, iNZight has been used throughout statistics education in New Zealand and elsewhere around the world.
Initially built (in R, of course) as a prototype, it was extended and fitted with new features by a series of University of Auckland statistics students under the expert supervision of Professor Chris Wild.
In recent years, it has faced many challenges, including the deprecation of GTK which powered the Desktop version, and a rising complexity making the alternative web version less and less viable.
It was time to put away the old and design something familiar, but new.

Over the past couple of years, I have been working on an updated Rserve ecosystem with the primary goal of using it to build a new and improved iNZight.
With most of that work now complete, I've begun designing the new tool, sticking where possible to the original ideas that made iNZight what it was, while taking advantage of modern web technologies.
In this talk, I will briefly recap the Rserve ecosystem from previous years' talks, before describing the architecture of the new tool - with demos, of course.


## Deck

All slides live in **[`reveal-react/`](reveal-react/)** — Reveal.js via `@revealjs/react`. No Rserve needed; the demo is a full-screen iframe embed of the live prototype.

```bash
cd reveal-react
pnpm install
pnpm dev       # http://localhost:5175
```

Speaker notes: press **S** in the deck. Edit `src/speakerNotes.ts`.

## Slides

| # | Slide | File |
|---|-------|------|
| — | Title | `TitleSlide.tsx` |
| 1 | So far | `StorySlide.tsx` |
| 2 | Tech stack | `TechStackSlide.tsx` |
| 3 | Architecture (+ graphics) | `AppArchSlide.tsx` |
| 4 | Demo (iframe) | `DemoSlide.tsx` |
| 5 | What's next | `RoadmapSlide.tsx` |
| — | Thank you | `ThankYouSlide.tsx` |

## Demo

The demo slide embeds `https://newinzight-prototype.up.railway.app/` in a full-screen iframe with browser chrome styling. The URL is set in `DemoSlide.tsx`.

## Narrative

See [`SLIDES.md`](SLIDES.md) for the full slide outline and talking points.
