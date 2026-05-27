import type { StatsYoYSlide as T } from "@/types/slides";

export default function StatsYoYSlide({ data }: { data: T }) {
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
      <div style={{ margin: "40px 0 48px" }}>
        {data.eyebrow && <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF", marginBottom: 12 }}>{data.eyebrow}</div>}
        <h1 style={{ fontSize: 56, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.02em", margin: 0, color: "#1E1E28" }}>{data.title}</h1>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, alignItems: "start" }}>
        {data.stats.map((s, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ width: "100%", height: 2, background: "#E9E9E9" }} />
            <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1, color: "#0033FF" }}>{s.figure}</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: "#1E1E28", lineHeight: 1.4 }}>{s.label}</div>
            {s.yoy && (
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "5px 12px", borderRadius: 999,
                background: s.trend === "down" ? "#FFE0F7" : "#D5CBFF",
                color: "#1E1E28", fontSize: 13, fontWeight: 600, width: "fit-content",
              }}>
                {s.trend === "down" ? "↓" : "↑"} {s.yoy}
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E", marginTop: 12 }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
