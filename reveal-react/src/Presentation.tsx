import { Deck } from "@revealjs/react";
import RevealNotes from "reveal.js/plugin/notes/notes.esm.js";
import "reveal.js/dist/reveal.css";

import { DeckChrome } from "./components/DeckChrome";
import { DeckSlide } from "./components/DeckSlide";
import { TitleSlide } from "./slides/TitleSlide";
import { StorySlide } from "./slides/StorySlide";
import { TechStackSlide } from "./slides/TechStackSlide";
import { AppArchSlide } from "./slides/AppArchSlide";
import { DemoSlide } from "./slides/DemoSlide";
import { RoadmapSlide } from "./slides/RoadmapSlide";
import { ThankYouSlide } from "./slides/ThankYouSlide";

const DECK_CONFIG = {
  width: 1280,
  height: 720,
  margin: 0,
  maxScale: Number.POSITIVE_INFINITY,
  hash: true,
  slideNumber: false,
  transition: "none" as const,
  backgroundTransition: "none" as const,
  controls: true,
  progress: true,
  center: false,
  defaultTiming: 90,
  showNotes: import.meta.env.VITE_SHOW_NOTES === "true",
};

export function Presentation() {
  return (
    <Deck config={DECK_CONFIG} plugins={[RevealNotes]}>
      <DeckChrome />

      <DeckSlide id="title">
        <TitleSlide />
      </DeckSlide>

      <DeckSlide id="story">
        <StorySlide />
      </DeckSlide>

      <DeckSlide id="techStack">
        <TechStackSlide />
      </DeckSlide>

      <DeckSlide id="appArch">
        <AppArchSlide />
      </DeckSlide>

      <DeckSlide id="demo">
        <DemoSlide />
      </DeckSlide>

      <DeckSlide id="roadmap">
        <RoadmapSlide />
      </DeckSlide>

      <DeckSlide id="thankYou">
        <ThankYouSlide />
      </DeckSlide>
    </Deck>
  );
}
