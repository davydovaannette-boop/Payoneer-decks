import type { QuoteSlide as T } from "@/types/slides";

export default function QuoteSlide({ data }: { data: T }) {
  const pg = String(data.pageNumber).padStart(2, "0");
  return (
    <div style={{
      width: 1280, height: 720, background: "#F1F2F7", color: "#1E1E28",
      fontFamily: "var(--font-payo)", display: "flex", flexDirection: "column",
      padding: "56px 64px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnWhite_RGB.png" alt="Payoneer" style={{ height: 26 }} />
        <div style={{ fontSize: 13, color: "#78787E", fontWeight: 600, letterSpacing: "0.08em" }}>{pg}</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 960 }}>
        <div style={{ fontSize: 72, color: "#0033FF", fontWeight: 700, lineHeight: 1, marginBottom: 24 }}>"</div>
        <blockquote style={{
          fontSize: 38, fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.02em",
          margin: 0, color: "#1E1E28",
        }}>
          {data.quote}
        </blockquote>
        <div style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 2, background: "#0033FF", borderRadius: 1 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#1E1E28" }}>{data.attribution}</div>
            {data.company && <div style={{ fontSize: 14, color: "#78787E", marginTop: 2 }}>{data.company}</div>}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#78787E" }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
