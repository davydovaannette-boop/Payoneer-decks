import type { BigStatSlide as T } from "@/types/slides";

export default function BigStatSlide({ data }: { data: T }) {
  const pg = String(data.pageNumber).padStart(2, "0");
  return (
    <div style={{
      width: 1280, height: 720, background: "#1E1E28", color: "#fff",
      fontFamily: "var(--font-payo)", padding: "56px 64px", overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnDark_RGB.png" alt="Payoneer" style={{ height: 28 }} />
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", fontWeight: 600, letterSpacing: "0.08em" }}>{pg}</div>
      </div>
      {data.eyebrow && (
        <div style={{ fontSize: 13, fontWeight: 600, color: "#C1B1FF", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 36 }}>{data.eyebrow}</div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 56, flex: 1, alignItems: "center" }}>
        <div style={{ fontSize: 220, fontWeight: 700, lineHeight: 0.9, letterSpacing: "-0.03em", color: "#fff" }}>
          {data.figurePrefix && <small style={{ fontSize: 60, fontWeight: 600, color: "#C1B1FF" }}>{data.figurePrefix}</small>}
          {data.figure}
          {data.figureSuffix && <small style={{ fontSize: 60, fontWeight: 600, color: "#C1B1FF" }}>{data.figureSuffix}</small>}
        </div>
        <div>
          <h2 style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#fff" }}>{data.title}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.55, color: "rgba(255,255,255,0.72)", margin: "0 0 24px" }}>{data.body}</p>
          {data.chip && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 18px", border: "1.5px solid #fff", borderRadius: 999, fontSize: 14, fontWeight: 500 }}>{data.chip}</div>
          )}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
        <div>{data.footer ?? "Confidential"}</div>
      </div>
    </div>
  );
}
