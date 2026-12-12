export const SLIDE_IDS = [
  "title",
  "story",
  "techStack",
  "appArch",
  "demo",
  "roadmap",
  "thankYou",
] as const;

export type SpeakerNotesKey = (typeof SLIDE_IDS)[number];

export const SPEAKER_NOTES: Record<SpeakerNotesKey, string> = {
  title: "Welcome. Old iNZight on the left, the new one coming into focus.",
  story:
    "Desktop and Shiny apps became unmanageable. Keep R for wrangling and analysis, " +
    "but a modern cross-platform web frontend. Rserve lets JS talk to R; " +
    "new Rserve packages make that easy to develop with.",
  techStack:
    "Top to bottom: the app, react-rserve hooks, rserve-ts typed client — browser side. " +
    "WebSocket. Then RserveTS, Rserve (one session per user), and R itself — data wrangling and analysis code.",
  appArch:
    "Old iNZight: plot, summary, inference all hang off the dataset. " +
    "[click] Summary and inference now belong to a plot — together, artifacts. " +
    "[click] So a dataset can have several plots, each with their own. " +
    "[click] Filter makes a child document, with its own artifacts. " +
    "[click] Add a variable to the filtered data — a history tree. " +
    "[click] Survey design is just another child document. " +
    "[click] Graphics: R computes geometry, the browser draws it; " +
    "the controller links plots and passes selections back to R.",
  demo: "Live prototype. Load data, pick variables, plots, summary, inference.",
  roadmap:
    "Soon: desktop app (Windows then Mac), public instance. " +
    "Later: more document types, modelling, modules.",
  thankYou: "Questions?",
};

export const SLIDE_TIMING: Record<SpeakerNotesKey, number> = {
  title: 30,
  story: 90,
  techStack: 90,
  appArch: 150,
  demo: 360,
  roadmap: 60,
  thankYou: 30,
};

export const TOTAL_TIMING = Object.values(SLIDE_TIMING).reduce(
  (a, b) => a + b,
  0,
);
