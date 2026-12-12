import oldImg from "../assets/img/old-inzight.png";
import newImg from "../assets/img/new-inzight.png";
import ialLogo from "../assets/img/ial-logo-dark.svg";

export function TitleSlide() {
  return (
    <div className="title">
      <div className="title__shots">
        <div className="title__shot">
          <div className="title__frame title__frame--old">
            <img src={oldImg} alt="iNZight desktop" />
          </div>
        </div>

        <svg className="title__arrow" viewBox="0 0 64 24" aria-hidden>
          <path
            d="M2 12h56M48 3l10 9-10 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="title__shot">
          <div className="title__frame title__frame--new">
            <img src={newImg} alt="The new iNZight" />
          </div>
        </div>
      </div>

      <div className="title__text">
        <h1 className="title__headline">
          The new iNZight is in sight
        </h1>
        <p className="title__byline">
          <strong>Tom Elliott</strong> · iNZight Analytics · University of
          Auckland
        </p>
        <p className="title__meta label">NZSA 2026</p>
      </div>

      <div className="credit">
        <img src={ialLogo} alt="iNZight Analytics Ltd" />
        <span>
          Supported by the Ngā Puanga Pūtaiao Fellowships, administered by the
          Royal Society Te Apārangi
        </span>
      </div>
    </div>
  );
}
