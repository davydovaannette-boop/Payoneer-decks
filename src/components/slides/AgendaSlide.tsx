import type { AgendaSlide as T } from "@/types/slides";

export default function AgendaSlide({ data }: { data: T }) {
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
      <div style={{ marginTop: 40, marginBottom: 32 }}>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#0033FF", marginBottom: 12 }}>Agenda</div>
        <h1 style={{ fontSize: 56, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.02em", margin: 0, color: "#1E1E28" }}>{data.title}</h1>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 0 }}>
        {data.items.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "baseline", gap: 24,
            padding: "16px 0", borderBottom: "1px solid #E9E9E9",
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0033FF", minWidth: 28, letterSpacing: "-0.01em" }}>{item.number}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#1E1E28", flex: 1 }}>{item.title}</div>
            {item.time && <div style={{ fontSize: 14, color: "#78787E", fontWeight: 500 }}>{item.time}</div>}
          </div>
        ))}
      </div>
      {data.presenter && (
        <div style={{ fontSize: 13, color: "#78787E", marginTop: 16 }}>Presenter: <strong style={{ color: "#1E1E28", fontWeight: 600 }}>{data.presenter}</strong></div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E", marginTop: 12 }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
