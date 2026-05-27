import type { SectionContentSlide as T } from "@/types/slides";

export default function SectionContentSlide({ data }: { data: T }) {
  const pg = String(data.pageNumber).padStart(2, "0");
  return (
    <div style={{
      width: 1280, height: 720, background: "#fff", color: "#1E1E28",
      fontFamily: "var(--font-payo)", display: "flex", flexDirection: "column",
      padding: "56px 64px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnWhite_RGB.png" alt="Payoneer" style={{ height: 26 }} />
        <div style={{ fontSize: 13, color: "#78787E", fontWeight: 600, letterSpacing: "0.08em" }}>{pg}</div>
      </div>
      <div style={{ margin: "40px 0 24px", maxWidth: 1100 }}>
        {data.eyebrow && <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF", marginBottom: 12 }}>{data.eyebrow}</div>}
        <h1 style={{ fontSize: 56, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.02em", margin: "0 0 18px", color: "#1E1E28" }}>{data.title}</h1>
        {data.subtitle && <p style={{ fontSize: 22, fontWeight: 500, color: "#4B4B53", lineHeight: 1.35, margin: 0, maxWidth: 900 }}>{data.subtitle}</p>}
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56, marginTop: 24 }}>
        <div>
          {data.body.split("\n").filter(Boolean).map((p, i) => (
            <p key={i} style={{ fontSize: 15, lineHeight: 1.6, color: "#1E1E28", margin: "0 0 14px" }}>{p}</p>
          ))}
        </div>
        {data.statFig && (
          <div style={{ background: "#F1F2F7", borderRadius: 16, padding: 28, display: "flex", flexDirection: "column", gap: 14 }}>
            {data.statLabel && <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#78787E" }}>{data.statLabel}</div>}
            <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1, color: "#0033FF" }}>{data.statFig}</div>
            {data.statDesc && <div style={{ fontSize: 14, lineHeight: 1.5, color: "#1E1E28" }}>{data.statDesc}</div>}
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E", marginTop: 24 }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
