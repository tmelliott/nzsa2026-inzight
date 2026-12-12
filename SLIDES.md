# NZSA 2026 — The new iNZight

**Presenter:** Tom Elliott · **Slot:** ~15 minutes

## Deck

Slides live in **[`reveal-react/`](reveal-react/)** — Reveal.js via `@revealjs/react`, with a full-screen iframe embed of the live app for the demo.

```bash
cd reveal-react
pnpm install
pnpm dev       # http://localhost:5175
```

## Core message

> iNZight is being rebuilt from the ground up as a modern web application — same teaching-first philosophy, completely new architecture. Here's a preview.

## Narrative

| # | Slide | ~min | Purpose |
|---|-------|------|---------|
| — | Title | 0:30 | |
| 1 | Overview | 2:00 | What iNZight is, why it's being rebuilt |
| 2 | Tech architecture | 2:00 | The stack: R + Rserve + TypeScript/React |
| 3 | App architecture | 2:00 | Document model, action log, modular features |
| 4 | Demo | 6:00 | Full-screen iframe of the live prototype |
| 5 | Roadmap | 2:00 | Desktop apps (Win → Mac), public instance, feature parity |
| — | Thank you | 0:30 | |

**Total: ~14:30** — comfortable for a 15-minute slot.

---

## Slide details

### Title

- "The new iNZight"
- Tom Elliott · iNZight Analytics
- NZSA 2026
- Fellowship acknowledgement

### 1. Overview

- iNZight: teaching-first data exploration tool, 10+ years
- Used across NZ schools, universities, government, international orgs
- Desktop (GTK) and web (Shiny Lite) versions on life support
- Rebuild = opportunity to modernise while preserving core teaching values
- Goal: one app that works everywhere — browser, desktop, managed instances

### 2. Tech architecture

- R backend via Rserve — one R session per user, state lives in R
- RserveTS: define typed functions and widgets in R
- rserve-ts: TypeScript client, Zod-validated types on the wire
- react-rserve: React hooks (useRserve, useWidget) for the UI
- Pipeline: R → RserveTS → rserve-ts → react-rserve → web UI

### 3. App architecture

- Hierarchical document model: dataset → survey → model → derived artifacts
- Action-first state: typed operations as source of truth, R code derived
- Modular feature boundaries: visualise, data ops, variable ops, summary/inference
- Widget-based UI: R owns state, React reflects it
- Designed for sharing (server snapshots) and recovery (session rehydration)

### 4. Demo

- Full-screen iframe embed of https://newinzight-prototype.up.railway.app/
- Walk through: loading data, selecting variables, multi-plot layout, plot types
- Show the widget interaction loop: UI → R → state update → UI reflects

### 5. Roadmap

- **Desktop apps:** Electron/Tauri wrappers — Windows first, then Mac
- **Public instance:** hosted version anyone can use (like current iNZight Lite)
- **Feature parity:** data operations, variable operations, summary/inference
- **Later:** survey support, advanced modules (time series, model fitting, etc.)

### Thank you

- inzight.co.nz
- GitHub: github.com/tmelliott
- tom@inzight.co.nz
