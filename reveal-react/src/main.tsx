import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import { Presentation } from "./Presentation";
import { TOTAL_TIMING } from "./speakerNotes";

const totalMin = Math.floor(TOTAL_TIMING / 60);
const totalSec = TOTAL_TIMING % 60;
const totalLabel =
  totalSec > 0 ? `${totalMin}m ${totalSec}s` : `${totalMin}m`;
console.log(`TOTAL_TIMING: ${TOTAL_TIMING}s (${totalLabel})`);

createRoot(document.getElementById("root")!).render(<Presentation />);
