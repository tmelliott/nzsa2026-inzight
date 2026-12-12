import ialLogo from "../assets/img/ial-logo-dark.svg";

export function ThankYouSlide() {
  return (
    <div className="end">
      <h1 className="end__big">Thank you</h1>
      <div className="end__links">
        <a href="https://inzight.nz" target="_blank" rel="noopener noreferrer">
          inzight.nz
        </a>
        <a href="https://github.com/tmelliott" target="_blank" rel="noopener noreferrer">
          github.com/tmelliott
        </a>
        <a href="mailto:tom@inzight.co.nz">tom@inzight.co.nz</a>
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
