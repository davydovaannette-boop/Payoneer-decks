import type { CoverSlide as T } from "@/types/slides";

export default function CoverSlide({ data }: { data: T }) {
  const pg = String(data.pageNumber).padStart(2, "0");
  return (
    <div style={{
      width: 1280, height: 720, background: "#1E1E28", color: "#fff",
      fontFamily: "var(--font-payo)", display: "flex", flexDirection: "column",
      position: "relative", overflow: "hidden",
    }}>
      {/* dot grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.08,
        backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1.5px)",
        backgroundSize: "36px 36px",
        WebkitMaskImage: "radial-gradient(ellipse at 25% 60%, #000 25%, transparent 70%)",
        maskImage: "radial-gradient(ellipse at 25% 60%, #000 25%, transparent 70%)",
      }} />
      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "56px 64px 0", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnDark_RGB.png" alt="Payoneer" style={{ height: 28 }} />
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 600, letterSpacing: "0.08em" }}>{pg}</div>
      </div>
      {/* body */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", position: "relative" }}>
        {data.subtitle && (
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#C1B1FF", marginBottom: 26 }}>{data.subtitle}</div>
        )}
        <h1 style={{ fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.025em", margin: 0, maxWidth: 1100, color: "#fff" }}>
          {data.title}
        </h1>
      </div>
      {/* footer */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 64px 36px", fontSize: 12, color: "rgba(255,255,255,0.5)", position: "relative" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          {data.confidential && <strong style={{ color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{data.confidential}</strong>}
          {data.footer && <><span>|</span><span>{data.footer}</span></>}
        </div>
        <div>{data.date ?? ""}</div>
      </div>
    </div>
  );
}
