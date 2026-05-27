import type { ClosingCTASlide as T } from "@/types/slides";

export default function ClosingCTASlide({ data }: { data: T }) {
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "56px 64px 0", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnDark_RGB.png" alt="Payoneer" style={{ height: 28 }} />
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", fontWeight: 600, letterSpacing: "0.08em" }}>{pg}</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
          <div style={{ width: 48, height: 2, background: "#C1B1FF", borderRadius: 1 }} />
          <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            {data.eyebrow ?? "Thank you"}
          </div>
        </div>
        <h1 style={{ fontSize: 88, fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.025em", margin: "0 0 28px", color: "#fff" }}>
          {data.title}
          {data.titleEm && <> <span style={{ color: "#FFCCF2" }}>{data.titleEm}</span></>}
        </h1>
        {data.subtitle && <p style={{ fontSize: 22, lineHeight: 1.45, color: "rgba(255,255,255,0.8)", maxWidth: 720, margin: 0 }}>{data.subtitle}</p>}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 64px 36px", fontSize: 13, color: "rgba(255,255,255,0.55)", position: "relative" }}>
        <a href={data.link ?? "#"} style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>{data.link ?? "payoneer.com"}</a>
        <div>{data.footer ?? "© 2026 Payoneer Inc. · Confidential"}</div>
      </div>
    </div>
  );
}
