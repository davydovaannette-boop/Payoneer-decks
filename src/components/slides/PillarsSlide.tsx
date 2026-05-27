import type { PillarsSlide as T } from "@/types/slides";

export default function PillarsSlide({ data }: { data: T }) {
  const pg = String(data.pageNumber).padStart(2, "0");
  const pillarsToShow = data.pillars.slice(0, 4);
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
      <div style={{ margin: "32px 0 36px" }}>
        {data.eyebrow && <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF", marginBottom: 12 }}>{data.eyebrow}</div>}
        <h1 style={{ fontSize: 48, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0, maxWidth: 900, color: "#1E1E28" }}>{data.title}</h1>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {pillarsToShow.map((p, i) => (
          <div key={i} style={{
            background: "#F1F2F7", borderRadius: 16, padding: "28px 24px",
            display: "flex", flexDirection: "column", gap: 16,
          }}>
            <div style={{
              width: 56, height: 56, background: "#1E1E28", borderRadius: 12,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="4" y="4" width="8" height="8" rx="1" fill="white" />
                <rect x="16" y="4" width="8" height="8" rx="1" fill="white" />
                <rect x="4" y="16" width="8" height="8" rx="1" fill="white" />
                <rect x="16" y="16" width="8" height="8" rx="1" fill="#C1B1FF" />
              </svg>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.2, margin: 0, color: "#1E1E28" }}>{p.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.55, color: "#4B4B53", margin: 0 }}>{p.body}</p>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E", marginTop: 16 }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
