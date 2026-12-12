import { Slide } from "@revealjs/react";
import type { ReactNode } from "react";
import { SLIDE_TIMING, SPEAKER_NOTES, type SpeakerNotesKey } from "../speakerNotes";

type Props = {
  id: SpeakerNotesKey;
  children: ReactNode;
};

export function DeckSlide({ id, children }: Props) {
  const timing = SLIDE_TIMING[id];
  return (
    <Slide notes={SPEAKER_NOTES[id]} data-timing={String(timing)}>
      {children}
    </Slide>
  );
}
