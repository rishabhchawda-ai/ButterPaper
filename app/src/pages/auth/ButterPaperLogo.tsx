import butterPaperLogo from "../../assets/ButterPaperLogo.png";
import bpText from "../../assets/BPText.png";

export function ButterPaperLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <img
        src={butterPaperLogo}
        alt="ButterPaper Logo"
        style={{ height: "64px", width: "auto", objectFit: "contain" }}
      />
      <img
        src={bpText}
        alt="ButterPaper"
        style={{ height: "36px", width: "auto", objectFit: "contain" }}
      />
    </div>
  );
}
