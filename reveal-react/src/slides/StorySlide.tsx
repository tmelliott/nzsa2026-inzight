import { Fragment } from "@revealjs/react";
import { Frame } from "../components/Frame";

export function StorySlide() {
  return (
    <Frame title="The journey so far …">
      <ul className="bullets">
        <li>Desktop and Shiny apps unmanageable</li>
        <li>
          Keep R for data wrangling, analysis
        </li>
        <li>
          Want a modernised, cross-platform web frontend
        </li>
        <Fragment asChild index={0}>
          <li className="bullets__then">Rserve: JS can talk to R</li>
        </Fragment>
        <Fragment asChild index={0}>
          <li className="bullets__then bullets__plus">New Rserve pkgs to simplify development</li>
        </Fragment>
      </ul>
    </Frame>
  );
}
