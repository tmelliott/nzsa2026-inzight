const INZIGHT_URL = "https://newinzight-prototype.up.railway.app/";

export function DemoSlide() {
  return (
    <div className="demo">
      <div className="demo__bar">
        <span className="demo__dot" />
        <span className="demo__dot" />
        <span className="demo__dot" />
        <span className="demo__url">{INZIGHT_URL}</span>
      </div>
      <iframe
        className="demo__iframe"
        src={INZIGHT_URL}
        title="iNZight prototype"
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
