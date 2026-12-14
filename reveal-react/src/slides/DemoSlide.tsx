import { useState } from "react";

const INZIGHT_URL = "https://newinzight-prototype.up.railway.app/";

const ZOOMS = [0.5, 0.6, 0.67, 0.75, 0.8, 0.9, 1];
const DEFAULT_ZOOM = ZOOMS.indexOf(1);

export function DemoSlide() {
  const [level, setLevel] = useState(DEFAULT_ZOOM);
  const zoom = ZOOMS[level];

  return (
    <div className="demo">
      <div className="demo__bar">
        <span className="demo__dot" />
        <span className="demo__dot" />
        <span className="demo__dot" />
        <div className="demo__zoom">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={level === 0}
            onClick={() => setLevel((l) => Math.max(0, l - 1))}
          >
            −
          </button>
          <button
            type="button"
            className="demo__zoom-value"
            aria-label="Reset zoom"
            onClick={() => setLevel(DEFAULT_ZOOM)}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={level === ZOOMS.length - 1}
            onClick={() => setLevel((l) => Math.min(ZOOMS.length - 1, l + 1))}
          >
            +
          </button>
        </div>
      </div>
      {/* Cross-origin, so zoom by rendering larger and scaling down. */}
      <div className="demo__frame">
        <iframe
          className="demo__iframe"
          src={INZIGHT_URL}
          title="iNZight prototype"
          allow="clipboard-read; clipboard-write"
          style={{
            width: `${100 / zoom}%`,
            height: `${100 / zoom}%`,
            transform: `scale(${zoom})`,
          }}
        />
      </div>
    </div>
  );
}
