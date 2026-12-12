import { Fragment } from "@revealjs/react";
import type { HTMLAttributes, ReactElement } from "react";
import { Frame } from "../components/Frame";

/** `step`: reveal order (bottom-to-top); omitted rows are always visible. */
type Row = { name: string; desc: string; mine?: boolean; step?: number };

const BROWSER: Row[] = [
  { name: "iNZight", desc: "the app" },
  { name: "react-rserve", desc: "React hooks", mine: true, step: 3 },
  { name: "rserve-ts", desc: "typed JS client", mine: true, step: 2 },
];

const SERVER: Row[] = [
  { name: "RserveTS", desc: "typed functions + widgets", mine: true, step: 1 },
  { name: "Rserve", desc: "one R session per user", step: 0 },
  { name: "R", desc: "Data wrangling, analysis code …" },
];

function Step({ index, children }: { index?: number; children: ReactElement }) {
  if (index === undefined) return children;
  return (
    <Fragment asChild index={index} animation="fade-up">
      {children}
    </Fragment>
  );
}

type StackRowProps = HTMLAttributes<HTMLDivElement> & {
  row: Row;
  side: "js" | "r";
};

function StackRow({ row, side, className, ...rest }: StackRowProps) {
  return (
    <div
      {...rest}
      className={`stack__row stack__row--${side} ${className ?? ""}`}
    >
      <span className="stack__name">
        {row.name}
        {row.mine && <span className="stack__mine">*</span>}
      </span>
      <span className="stack__desc">{row.desc}</span>
    </div>
  );
}

export function TechStackSlide() {
  return (
    <Frame title="Tech stack">
      <div className="stack">
        <div className="stack__side stack__side--js">
          <span>browser</span>
        </div>
        <div className="stack__rows">
          {BROWSER.map((row) => (
            <Step key={row.name} index={row.step}>
              <StackRow row={row} side="js" />
            </Step>
          ))}
        </div>

        <div className="stack__wire">websocket</div>

        <div className="stack__side stack__side--r">
          <span>server</span>
        </div>
        <div className="stack__rows">
          {SERVER.map((row) => (
            <Step key={row.name} index={row.step}>
              <StackRow row={row} side="r" />
            </Step>
          ))}
        </div>

        <Step index={SERVER[0].step}>
          <p className="stack__note">
            <span className="stack__mine">*</span> built for this project
          </p>
        </Step>
      </div>
    </Frame>
  );
}
