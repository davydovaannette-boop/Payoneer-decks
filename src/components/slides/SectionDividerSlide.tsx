import type { SectionDividerSlide as T } from "@/types/slides";

export default function SectionDividerSlide({ data }: { data: T }) {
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
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {data.eyebrow && (
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
            <div style={{ width: 48, height: 2, background: "#0033FF", borderRadius: 1 }} />
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF" }}>{data.eyebrow}</div>
          </div>
        )}
        {data.sectionNum && (
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#78787E", marginBottom: 24 }}>Section {data.sectionNum}</div>
        )}
        <h1 style={{ fontSize: 88, fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.025em", margin: 0, color: "#1E1E28", maxWidth: 1060 }}>
          {data.line1}
          {data.line2 && <><br />{data.line2}</>}
        </h1>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E" }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
