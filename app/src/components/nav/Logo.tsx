import butterPaperLogo from "../../assets/ButterPaperLogo.png";
import bpText from "../../assets/BPText.png";

export function Logo(props: { size?: number }) {
  return (
    <img
      src={butterPaperLogo}
      alt="ButterPaper Logo"
      style={{ height: "36px", width: "auto", objectFit: "contain" }}
    />
  );
}

export function LogoText({ className }: { className?: string }) {
  return (
    <img
      src={bpText}
      alt="ButterPaper"
      style={{ height: "22px", width: "auto", objectFit: "contain" }}
      className={className}
    />
  );
}
