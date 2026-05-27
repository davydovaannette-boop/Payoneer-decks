"use client";
import { useCallback, useState } from "react";

interface Props {
  onUpload: (file: File) => void;
  loading: boolean;
  error?: string | null;
}

export default function UploadZone({ onUpload, loading, error }: Props) {
  const [drag, setDrag] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.name.endsWith(".pptx")) {
        alert("Please upload a .pptx file.");
        return;
      }
      onUpload(file);
    },
    [onUpload]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F1F2F7" }}>
      <div style={{ textAlign: "center", maxWidth: 640, width: "100%", padding: "0 24px" }}>
        {/* Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/Payoneer_Master_Logo_OnWhite_RGB.png" alt="Payoneer" style={{ height: 32, marginBottom: 48 }} />

        <h1 style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.025em", color: "#1E1E28", margin: "0 0 12px", lineHeight: 1.05 }}>
          Vibe Deck
        </h1>
        <p style={{ fontSize: 18, color: "#4B4B53", margin: "0 0 48px", lineHeight: 1.5 }}>
          Upload your presentation. Get it styled in the Payoneer design system.<br />
          Chat to refine. Export as PDF or PPTX.
        </p>

        <label
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          style={{
            display: "block", border: `2px dashed ${drag ? "#0033FF" : "#D9D9D9"}`,
            borderRadius: 20, padding: "56px 40px", cursor: loading ? "not-allowed" : "pointer",
            background: drag ? "rgba(0,51,255,0.04)" : "#fff",
            transition: "all 0.15s",
          }}
        >
          <input type="file" accept=".pptx" onChange={onChange} style={{ display: "none" }} disabled={loading} />

          {loading ? (
            <>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{
                  width: 24, height: 24, border: "3px solid #E9E9E9", borderTopColor: "#0033FF",
                  borderRadius: "50%", animation: "spin 0.8s linear infinite",
                }} />
                <span style={{ fontSize: 18, fontWeight: 600, color: "#1E1E28" }}>Designing your deck…</span>
              </div>
              <p style={{ color: "#78787E", margin: 0, fontSize: 14 }}>Claude is applying the Payoneer design system.</p>
            </>
          ) : (
            <>
              <div style={{ fontSize: 40, marginBottom: 16 }}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ margin: "0 auto" }}>
                  <rect width="48" height="48" rx="12" fill="#1E1E28" />
                  <path d="M24 14v16M16 22l8-8 8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="14" y="32" width="20" height="2.5" rx="1.25" fill="white" />
                </svg>
              </div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#1E1E28", marginBottom: 8 }}>Drop your .pptx file here</div>
              <div style={{ fontSize: 14, color: "#78787E" }}>or click to browse · PowerPoint (.pptx) only</div>
            </>
          )}
        </label>

        {error && <p style={{ color: "#FF3366", marginTop: 16, fontSize: 13 }}>⚠ {error}</p>}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}
