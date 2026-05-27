"use client";
import { useState, useCallback, useEffect } from "react";
import type { Slide } from "@/types/slides";
import { convertSlide } from "@/lib/assignTemplates";
import UploadZone from "@/components/UploadZone";
import SlideCarousel from "@/components/SlideCarousel";
import EditPanel from "@/components/EditPanel";
import SlideCanvas from "@/components/slides/SlideCanvas";
import SlideRenderer from "@/components/slides/SlideRenderer";

export default function Home() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const handleUpload = useCallback(async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      setSlides(data.slides);
      setActiveIdx(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setUploading(false);
    }
  }, []);

  const handleSlideChange = useCallback((updates: Partial<Slide> & { template?: Slide["template"] }) => {
    setSlides((prev) =>
      prev.map((s, i) => {
        if (i !== activeIdx) return s;
        if (updates.template && updates.template !== s.template) {
          return convertSlide(s, updates.template);
        }
        return { ...s, ...updates } as Slide;
      })
    );
  }, [activeIdx]);

  const handleExportPptx = useCallback(async () => {
    setExporting(true);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slides, format: "pptx", baseUrl: window.location.origin }),
      });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "payoneer-deck.pptx"; a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }, [slides]);

  const handleExportPdf = useCallback(() => {
    window.print();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (slides.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") setActiveIdx((i) => Math.min(slides.length - 1, i + 1));
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") setActiveIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  if (slides.length === 0) {
    return <UploadZone onUpload={handleUpload} loading={uploading} error={error} />;
  }

  const activeSlide = slides[activeIdx];

  return (
    <>
      {/* Print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #print-area, #print-area * { visibility: visible !important; }
          #print-area { position: fixed; inset: 0; display: block !important; }
          .pslide { page-break-after: always; width: 1280px; height: 720px; overflow: hidden; }
          @page { size: 1280px 720px; margin: 0; }
        }
      `}</style>

      {/* Hidden print area */}
      <div id="print-area" style={{ display: "none" }}>
        {slides.map((slide) => (
          <div key={slide.id} className="pslide">
            <SlideRenderer slide={slide} />
          </div>
        ))}
      </div>

      <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ height: 52, background: "#1E1E28", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/Payoneer_Master_Logo_OnDark_RGB.png" alt="Payoneer" style={{ height: 20 }} />
            <div style={{ width: 1, height: 18, background: "rgba(255,255,255,0.15)" }} />
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>Vibe Deck</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{slides.length} slides</span>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              onClick={() => { setSlides([]); setActiveIdx(0); setError(null); }}
              style={{ all: "unset", cursor: "pointer", fontSize: 12, color: "rgba(255,255,255,0.55)", padding: "6px 12px", borderRadius: 6 }}
            >
              New deck
            </button>
            <button
              onClick={handleExportPdf}
              style={{ all: "unset", cursor: "pointer", fontSize: 13, color: "rgba(255,255,255,0.85)", padding: "6px 14px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.18)", fontWeight: 500 }}
            >
              PDF
            </button>
            <button
              onClick={handleExportPptx}
              disabled={exporting}
              style={{ all: "unset", cursor: exporting ? "default" : "pointer", fontSize: 13, fontWeight: 600, color: "#fff", background: "#0033FF", padding: "6px 16px", borderRadius: 6, opacity: exporting ? 0.7 : 1 }}
            >
              {exporting ? "Exporting…" : "Export PPTX"}
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Carousel */}
          <SlideCarousel slides={slides} active={activeIdx} onSelect={setActiveIdx} />

          {/* Main preview */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "28px 24px", overflow: "hidden", background: "#F1F2F7" }}>
            {/* Nav */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <button
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                style={{ all: "unset", cursor: activeIdx === 0 ? "default" : "pointer", width: 30, height: 30, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", opacity: activeIdx === 0 ? 0.3 : 1, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7l4 4" stroke="#1E1E28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <span style={{ fontSize: 12, color: "#78787E", fontWeight: 500, minWidth: 60, textAlign: "center" }}>{activeIdx + 1} / {slides.length}</span>
              <button
                onClick={() => setActiveIdx((i) => Math.min(slides.length - 1, i + 1))}
                disabled={activeIdx === slides.length - 1}
                style={{ all: "unset", cursor: activeIdx === slides.length - 1 ? "default" : "pointer", width: 30, height: 30, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", opacity: activeIdx === slides.length - 1 ? 0.3 : 1, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="#1E1E28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>

            {/* Slide */}
            <div style={{ width: "100%", maxWidth: 880, borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06), 0 20px 40px rgba(0,0,0,0.10)" }}>
              <SlideCanvas>
                <SlideRenderer slide={activeSlide} />
              </SlideCanvas>
            </div>

            {/* Template badge */}
            <div style={{ marginTop: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#78787E", textTransform: "uppercase", letterSpacing: "0.08em", background: "#fff", padding: "3px 10px", borderRadius: 99, border: "1px solid #E9E9E9" }}>
                {activeSlide.template.replace(/-/g, " ")}
              </span>
            </div>
          </div>

          {/* Edit panel */}
          <EditPanel slide={activeSlide} onChange={handleSlideChange} />
        </div>
      </div>
    </>
  );
}
