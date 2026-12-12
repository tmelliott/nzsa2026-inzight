import { Frame } from "../components/Frame";

export function RoadmapSlide() {
  return (
    <Frame title="What's next">
      <div className="road">
        <div>
          <span className="label">soon</span>
          <ul>
            <li>Desktop app (Windows, then Mac)</li>
            <li>Public instance</li>
          </ul>
        </div>
        <div className="road__later">
          <span className="label">later</span>
          <ul>
            <li>More document types</li>
            <li>Modelling</li>
            <li>Modules</li>
          </ul>
        </div>
      </div>
    </Frame>
  );
}
