import { useEffect, useState, type RefObject } from "react";
import { useReveal } from "@revealjs/react";

const EVENTS = ["slidechanged", "fragmentshown", "fragmenthidden", "ready"];

/** Current fragment index (-1 before the first) while `ref` is on the current slide. */
export function useFragmentStep(ref: RefObject<HTMLElement | null>): number {
  const deck = useReveal();
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!deck) return;

    const update = () => {
      const current = deck.getCurrentSlide();
      if (!ref.current || !current?.contains(ref.current)) return;
      setStep(deck.getIndices().f ?? -1);
    };

    update();
    for (const e of EVENTS) deck.on(e, update);
    return () => {
      for (const e of EVENTS) deck.off(e, update);
    };
  }, [deck, ref]);

  return step;
}
