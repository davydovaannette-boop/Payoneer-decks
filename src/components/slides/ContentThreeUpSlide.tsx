import type { ContentThreeUpSlide as T } from "@/types/slides";

export default function ContentThreeUpSlide({ data }: { data: T }) {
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
      <div style={{ margin: "32px 0 36px" }}>
        {data.eyebrow && <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF", marginBottom: 12 }}>{data.eyebrow}</div>}
        <h1 style={{ fontSize: 56, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.02em", margin: 0, maxWidth: 980, color: "#1E1E28" }}>{data.title}</h1>
        {data.subtitle && <p style={{ fontSize: 18, color: "#4B4B53", maxWidth: 760, margin: "16px 0 0", lineHeight: 1.5 }}>{data.subtitle}</p>}
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, alignContent: "start" }}>
        {data.items.map((item, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: "#0033FF", lineHeight: 1, letterSpacing: "-0.02em" }}>{item.num}</div>
            <div style={{ width: 36, height: 2, background: "#1E1E28", borderRadius: 1 }} />
            <h3 style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.18, letterSpacing: "-0.02em", margin: 0, color: "#1E1E28" }}>{item.title}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.55, color: "#1E1E28", margin: 0 }}>{item.body}</p>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E" }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
