import { Fragment } from "@revealjs/react";
import { useRef, type CSSProperties } from "react";
import { Frame } from "../components/Frame";
import { useFragmentStep } from "../components/useFragmentStep";

const INK = "var(--ink)";
const MUTED = "var(--ink-3)";
const LINE = "var(--line)";
const BLUE = "var(--blue)";
const NAVY = "var(--navy)";

function Arrowhead({ id, color = MUTED }: { id: string; color?: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
    >
      <path d="M0 0L10 5L0 10z" fill={color} />
    </marker>
  );
}

const NODE_H = 54;
const DOC_W = 190;
const ART_W = 130;
const MOVE = "600ms cubic-bezier(0.4, 0, 0.2, 1)";

type Pos = { x: number; y: number; hidden?: boolean };

type NodeProps = Pos & {
  w: number;
  label: string;
  kind?: string;
  group?: boolean;
};

function Node({ x, y, hidden, w, label, kind, group }: NodeProps) {
  const artifact = !kind;
  return (
    <g
      style={{
        transform: `translate(${x}px, ${y}px)`,
        opacity: hidden ? 0 : 1,
        transition: `transform ${MOVE}, opacity 400ms`,
      }}
    >
      <rect
        width={w}
        height={NODE_H}
        rx={10}
        fill={group ? "#fff" : artifact ? "var(--wash)" : "#fff"}
        stroke={group ? MUTED : artifact ? "none" : INK}
        strokeWidth={1.5}
        strokeDasharray={group ? "6 5" : undefined}
      />
      {artifact ? (
        <text x={w / 2} y={33} fontSize={18} fontWeight={600}
          textAnchor="middle" style={group ? { fill: MUTED } : undefined}>
          {label}
        </text>
      ) : (
        <>
          <text x={16} y={25} fontSize={18} fontWeight={600}>{label}</text>
          <text x={16} y={43} fontSize={12} className="fig-mono"
            style={{ fill: MUTED }}>
            {kind}
          </text>
        </>
      )}
    </g>
  );
}

/** Elbow edge; always M-H-V-H so `d` can interpolate between layouts. */
function elbow(x0: number, y0: number, xm: number, y1: number, x1: number) {
  return `M${x0} ${y0}H${xm}V${y1}H${x1}`;
}

function Edge({ d, hidden, arrow }: { d: string; hidden?: boolean; arrow?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={MUTED}
      strokeWidth={1.5}
      markerEnd={arrow ? "url(#arch-arrow)" : undefined}
      style={{
        d: `path("${d}")`,
        opacity: hidden ? 0 : 1,
        transition: `d ${MOVE}, opacity 400ms`,
      } as CSSProperties}
    />
  );
}

type Box = Pos & { w: number; h: number; big?: boolean };

type Layout = Record<
  | "data" | "plot" | "summary" | "inference"
  | "plot2" | "summary2" | "inference2"
  | "filter" | "filterArtifacts" | "bmi" | "bmiArtifacts"
  | "survey" | "surveyArtifacts",
  Pos
> & { dataArtifacts: Box };

const DATA: Pos = { x: 20, y: 90 };
const DATA_RIGHT = DATA.x + DOC_W;
const DATA_MID = DATA.y + NODE_H / 2;
const ART_X = 290;
const ROW = 90;
/** Column for collapsed artifacts boxes; clears the most-indented document. */
const ART_COL = 340;
const CHILD_Y = DATA.y + 110;

const hide = <T extends Pos>(p: T): T => ({ ...p, hidden: true });

/** Dashed box around plot, summary and inference once they're nested. */
const BIG_BOX: Box = { x: 270, y: 14, w: 350, h: 186, big: true };
const BIGGER_BOX: Box = { x: 270, y: 0, w: 350, h: 300, big: true };

/** A second plot with its own children. */
const PLOT2: Pick<Layout, "plot2" | "summary2" | "inference2"> = {
  plot2: { x: ART_X, y: 200 },
  summary2: { x: 470, y: 170 },
  inference2: { x: 470, y: 230 },
};
const SMALL_BOX: Box = { x: ART_COL, y: DATA.y, w: ART_W, h: NODE_H };

/** Old iNZight: plot, summary and inference all hang off the dataset. */
const OLD: Layout = {
  data: DATA,
  plot: { x: ART_X, y: 10 },
  summary: { x: ART_X, y: 90 },
  inference: { x: ART_X, y: 170 },
  plot2: hide(PLOT2.plot2),
  summary2: hide(PLOT2.summary2),
  inference2: hide(PLOT2.inference2),
  dataArtifacts: hide(BIG_BOX),
  filter: hide({ x: 70, y: CHILD_Y }),
  filterArtifacts: hide({ x: ART_COL, y: CHILD_Y }),
  bmi: hide({ x: 120, y: CHILD_Y + ROW }),
  bmiArtifacts: hide({ x: ART_COL, y: CHILD_Y + ROW }),
  survey: hide({ x: 70, y: CHILD_Y + 2 * ROW }),
  surveyArtifacts: hide({ x: ART_COL, y: CHILD_Y + 2 * ROW }),
};

/** Summary and inference become children of the plot. */
const NESTED: Layout = {
  ...OLD,
  plot: { x: ART_X, y: DATA.y },
  summary: { x: 470, y: DATA.y - 40 },
  inference: { x: 470, y: DATA.y + 40 },
  dataArtifacts: BIG_BOX,
};

/** A document can have many artifacts. */
const TWO_PLOTS: Layout = {
  ...NESTED,
  plot: { x: ART_X, y: 70 },
  summary: { x: 470, y: 40 },
  inference: { x: 470, y: 100 },
  ...PLOT2,
  dataArtifacts: BIGGER_BOX,
};

const COLLAPSED = hide({ x: ART_COL, y: DATA.y });

/** Artifacts collapse into a box; a filtered child document appears. */
const FILTERED: Layout = {
  ...TWO_PLOTS,
  plot: COLLAPSED,
  summary: COLLAPSED,
  inference: COLLAPSED,
  plot2: COLLAPSED,
  summary2: COLLAPSED,
  inference2: COLLAPSED,
  dataArtifacts: SMALL_BOX,
  filter: { x: 70, y: CHILD_Y },
  filterArtifacts: { x: ART_COL, y: CHILD_Y },
};

const FULL: Layout = {
  ...FILTERED,
  bmi: { x: 120, y: CHILD_Y + ROW },
  bmiArtifacts: { x: ART_COL, y: CHILD_Y + ROW },
};

const SURVEY: Layout = {
  ...FULL,
  survey: { x: 70, y: CHILD_Y + 2 * ROW },
  surveyArtifacts: { x: ART_COL, y: CHILD_Y + 2 * ROW },
};

const LAYOUTS = [OLD, NESTED, TWO_PLOTS, FILTERED, FULL, SURVEY];

const mid = (p: Pos) => p.y + NODE_H / 2;

/** Arrow from the dataset's right edge to an artifact. */
const fromDataRight = (p: Pos) =>
  elbow(DATA_RIGHT, DATA_MID, DATA_RIGHT + 40, mid(p), p.x - 4);

/** Arrow from a document's right edge to its artifacts box. */
const fromDocRight = (doc: Pos, p: Pos) =>
  elbow(doc.x + DOC_W, mid(doc), doc.x + DOC_W + 12, mid(p), p.x - 4);

/** Edge down the left of a document to an indented child. */
const fromDocLeft = (parent: Pos, p: Pos) =>
  elbow(parent.x + 24, parent.y + NODE_H, parent.x + 24, mid(p), p.x);

/** Dashed artifacts box; morphs between the big grouping box and the collapsed node. */
function ArtifactsBox({ x, y, w, h, big, hidden }: Box) {
  const label = { fontSize: 18, fontWeight: 600, style: { fill: MUTED } };
  return (
    <g
      style={{
        transform: `translate(${x}px, ${y}px)`,
        opacity: hidden ? 0 : 1,
        transition: `transform ${MOVE}, opacity 400ms`,
      }}
    >
      <rect
        rx={10}
        fill="#fff"
        stroke={MUTED}
        strokeWidth={1.5}
        strokeDasharray="6 5"
        style={{ width: w, height: h, transition: `width ${MOVE}, height ${MOVE}` }}
      />
      <text x={14} y={28} {...label}
        style={{ ...label.style, opacity: big ? 1 : 0, transition: "opacity 300ms" }}>
        artifacts
      </text>
      <text x={ART_W / 2} y={33} textAnchor="middle" {...label}
        style={{ ...label.style, opacity: big ? 0 : 1, transition: "opacity 300ms" }}>
        artifacts
      </text>
    </g>
  );
}

function DocumentsFigure({ step }: { step: number }) {
  const L = LAYOUTS[Math.max(0, Math.min(step, LAYOUTS.length - 1))];
  const fromPlot = (plot: Pos, p: Pos) =>
    elbow(plot.x + ART_W, mid(plot), plot.x + ART_W + 20, mid(p), p.x - 4);
  const artifactEdge = (p: Pos) =>
    L === OLD ? fromDataRight(p) : fromPlot(L.plot, p);

  return (
    <svg className="fig" viewBox="0 0 720 460" role="img"
      aria-label="Document tree with artifacts">
      <defs>
        <Arrowhead id="arch-arrow" />
      </defs>

      <ArtifactsBox {...L.dataArtifacts} />

      <Edge d={fromDataRight(L.plot)} arrow />
      <Edge d={artifactEdge(L.summary)} hidden={L.summary.hidden} arrow />
      <Edge d={artifactEdge(L.inference)} hidden={L.inference.hidden} arrow />
      <Edge d={fromDataRight(L.plot2)} hidden={L.plot2.hidden} arrow />
      <Edge d={fromPlot(L.plot2, L.summary2)} hidden={L.summary2.hidden} arrow />
      <Edge d={fromPlot(L.plot2, L.inference2)} hidden={L.inference2.hidden} arrow />
      <Edge d={fromDocLeft(L.data, L.survey)} hidden={L.survey.hidden} />
      <Edge d={fromDocLeft(L.data, L.filter)} hidden={L.filter.hidden} />
      <Edge d={fromDocRight(L.filter, L.filterArtifacts)}
        hidden={L.filterArtifacts.hidden} arrow />
      <Edge d={fromDocLeft(L.filter, L.bmi)} hidden={L.bmi.hidden} />
      <Edge d={fromDocRight(L.bmi, L.bmiArtifacts)}
        hidden={L.bmiArtifacts.hidden} arrow />
      <Edge d={fromDocRight(L.survey, L.surveyArtifacts)}
        hidden={L.surveyArtifacts.hidden} arrow />

      <Node {...L.data} w={DOC_W} label="sample.csv" kind="data" />
      <Node {...L.filter} w={DOC_W} label="filter: age ≥ 12" kind="data" />
      <Node {...L.bmi} w={DOC_W} label="+ BMI" kind="data" />
      <Node {...L.survey} w={DOC_W} label="survey design" kind="survey" />
      <Node {...L.plot} w={ART_W} label="plot" />
      <Node {...L.summary} w={ART_W} label="summary" />
      <Node {...L.inference} w={ART_W} label="inference" />
      <Node {...L.plot2} w={ART_W} label="plot" />
      <Node {...L.summary2} w={ART_W} label="summary" />
      <Node {...L.inference2} w={ART_W} label="inference" />
      <Node {...L.filterArtifacts} w={ART_W} label="artifacts" group />
      <Node {...L.bmiArtifacts} w={ART_W} label="artifacts" group />
      <Node {...L.surveyArtifacts} w={ART_W} label="artifacts" group />
    </svg>
  );
}

const DOTS: [number, number, boolean][] = [
  [36, 118, false], [46, 108, false], [52, 120, false], [60, 100, false],
  [68, 110, false], [74, 92, true], [82, 98, true], [88, 84, true],
  [94, 90, true], [100, 76, true], [108, 82, false], [114, 66, false],
  [122, 72, false], [128, 58, false], [136, 62, false], [142, 50, false],
  [58, 86, false], [118, 96, false], [96, 110, false], [140, 78, false],
];

const BARS: [number, number, number][] = [
  // x, total height, highlighted height
  [218, 40, 10], [240, 72, 30], [262, 88, 52], [284, 56, 20], [306, 30, 4],
];

function GraphicsFigure() {
  return (
    <svg className="fig" viewBox="0 0 360 420" role="img"
      aria-label="Linked graphics: browser and R joined by a controller">
      <defs>
        <Arrowhead id="gfx-arrow" />
        <Arrowhead id="gfx-arrow-navy" color={NAVY} />
      </defs>

      <rect x={0} y={0} width={360} height={204} rx={10}
        fill="var(--blue-wash)" />
      <rect x={0} y={216} width={360} height={204} rx={10}
        fill="var(--navy-wash)" />
      <text x={12} y={22} className="fig-mono" fontSize={12}
        letterSpacing="0.12em" style={{ fill: "#0b6f9c" }}>
        BROWSER
      </text>
      <text x={12} y={408} className="fig-mono" fontSize={12}
        letterSpacing="0.12em" style={{ fill: NAVY }}>
        SERVER
      </text>

      {/* scatter with brush */}
      <rect x={24} y={34} width={130} height={100} rx={4} fill="#fff"
        stroke={LINE} />
      <rect x={68} y={70} width={40} height={36} fill="none" stroke={BLUE}
        strokeWidth={1.5} strokeDasharray="4 3" />
      {DOTS.map(([cx, cy, on], i) => (
        <circle key={i} cx={cx} cy={cy} r={3.6}
          fill={on ? BLUE : "#c4c9d1"} />
      ))}

      {/* linked bar chart */}
      <rect x={206} y={34} width={130} height={100} rx={4} fill="#fff"
        stroke={LINE} />
      {BARS.map(([x, h, hi]) => (
        <g key={x}>
          <rect x={x} y={126 - h} width={16} height={h} fill="#c4c9d1" />
          <rect x={x} y={126 - hi} width={16} height={hi} fill={BLUE} />
        </g>
      ))}

      {/* browser <-> controller */}
      <g fill="none" stroke={MUTED} strokeWidth={1.5}
        markerStart="url(#gfx-arrow)" markerEnd="url(#gfx-arrow)">
        <path d="M130 138V166" />
        <path d="M230 138V166" />
      </g>
      <text x={180} y={157} textAnchor="middle" fontSize={11}
        className="fig-mono" style={{ fill: MUTED }}>
        brush · hover
      </text>

      {/* controller spans the boundary */}
      <rect x={100} y={170} width={160} height={80} rx={40} fill="#fff"
        stroke={INK} strokeWidth={2} />
      <text x={180} y={206} textAnchor="middle" fontSize={19}
        fontWeight={650}>
        controller
      </text>
      <text x={180} y={227} textAnchor="middle" fontSize={11}
        className="fig-mono" style={{ fill: MUTED }}>
        selection
      </text>

      {/* R side */}
      <rect x={100} y={320} width={160} height={50} rx={8} fill="#fff"
        stroke={NAVY} strokeWidth={1.5} />
      <text x={180} y={351} textAnchor="middle" fontSize={18}
        className="fig-mono" fontWeight={600} style={{ fill: NAVY }}>
        R
      </text>

      <path d="M180 254V314" fill="none" stroke={MUTED} strokeWidth={1.5}
        markerEnd="url(#gfx-arrow)" />
      <text x={188} y={290} fontSize={11} className="fig-mono"
        style={{ fill: MUTED }}>
        selection
      </text>

      <g fill="none" stroke={NAVY} strokeWidth={1.5}
        markerEnd="url(#gfx-arrow-navy)">
        <path d="M100 345H50V140" />
        <path d="M260 345H310V140" />
      </g>
      <text x={66} y={290} fontSize={11} className="fig-mono"
        textAnchor="middle" transform="rotate(-90 66 290)"
        style={{ fill: NAVY }}>
        geometry
      </text>
    </svg>
  );
}

export function AppArchSlide() {
  const ref = useRef<HTMLDivElement>(null);
  const step = useFragmentStep(ref);

  return (
    <Frame
      title="Architecture"
      footer={
        <Fragment index={LAYOUTS.length - 1} as="span">
          Graphics: Bailey Apatu (MSD Mainstream Internship Programme)
        </Fragment>
      }
    >
      <div className="arch" ref={ref}>
        <div className="arch__docs">
          <DocumentsFigure step={step + 1} />
          {LAYOUTS.slice(1).map((_, i) => (
            <Fragment key={i} index={i} as="span" className="arch__step" />
          ))}
        </div>
        <Fragment index={LAYOUTS.length - 1} className="arch__gfx">
          <div className="label" style={{ marginBottom: 12 }}>graphics</div>
          <GraphicsFigure />
        </Fragment>
      </div>
    </Frame>
  );
}
