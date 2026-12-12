import { useEffect } from "react";
import { useReveal } from "@revealjs/react";

export function DeckChrome() {
  const deck = useReveal();

  useEffect(() => {
    if (!deck) return;

    const root = document.querySelector(".reveal") as HTMLElement | null;
    const slides = document.querySelector(".reveal .slides") as HTMLElement | null;
    if (!root || !slides) return;

    const syncInsets = () => {
      const rootRect = root.getBoundingClientRect();
      const slidesRect = slides.getBoundingClientRect();

      root.style.setProperty(
        "--deck-bottom",
        `${Math.max(0, rootRect.bottom - slidesRect.bottom)}px`,
      );
      root.style.setProperty(
        "--deck-right",
        `${Math.max(0, rootRect.right - slidesRect.right)}px`,
      );
      root.style.setProperty(
        "--deck-left",
        `${Math.max(0, slidesRect.left - rootRect.left)}px`,
      );
    };

    syncInsets();
    deck.on("resize", syncInsets);
    deck.on("slidechanged", syncInsets);

    const ro = new ResizeObserver(syncInsets);
    ro.observe(root);

    return () => {
      deck.off("resize", syncInsets);
      deck.off("slidechanged", syncInsets);
      ro.disconnect();
      root.style.removeProperty("--deck-bottom");
      root.style.removeProperty("--deck-right");
      root.style.removeProperty("--deck-left");
    };
  }, [deck]);

  return null;
}
