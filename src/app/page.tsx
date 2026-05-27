"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import type { Slide, ChatMessage } from "@/types/slides";
import UploadZone from "@/components/UploadZone";
import SlideCarousel from "@/components/SlideCarousel";
import ChatPanel from "@/components/ChatPanel";
import SlideCanvas from "@/components/slides/SlideCanvas";
import SlideRenderer from "@/components/slides/SlideRenderer";

function nanoid() {
  return Math.random().toString(36).slice(2);
}

export default function Home() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mainSlideRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation
  useEffect(() => {
    if (slides.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") setActiveIdx((i) => Math.min(slides.length - 1, i + 1));
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") setActiveIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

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
      setChatMessages([]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setUploading(false);
    }
  }, []);

  const handleChat = useCallback(async (text: string) => {
    const userMsg: ChatMessage = { id: nanoid(), role: "user", content: text };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slides, messages: [...chatMessages, userMsg] }),
      });
      const data = await res.json();
      const assistantMsg: ChatMessage = { id: nanoid(), role: "assistant", content: data.message ?? "Done." };
      setChatMessages((prev) => [...prev, assistantMsg]);
      if (data.slideUpdates?.length > 0) {
        setSlides((prev) =>
          prev.map((s) => {
            const update = data.slideUpdates.find((u: { id: string }) => u.id === s.id);
            return update ? { ...s, ...update } : s;
          })
        );
      }
    } catch {
      setChatMessages((prev) => [...prev, { id: nanoid(), role: "assistant", content: "Sorry, something went wrong." }]);
    } finally {
      setChatLoading(false);
    }
  }, [slides, chatMessages]);

  const handleExportPptx = useCallback(async () => {
    const res = await fetch("/api/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slides, format: "pptx", baseUrl: window.location.origin }),
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "payoneer-deck.pptx";
    a.click();
    URL.revokeObjectURL(url);
  }, [slides]);

  const handleExportPdf = useCallback(() => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    const slidesHtml = slides.map((slide, i) => {
      const el = document.querySelector(`[data-slide-id="${slide.id}"]`) as HTMLElement;
      const html = el ? el.innerHTML : "";
      return `<div class="print-slide">${html}</div>`;
    }).join("");
    printWindow.document.write(`<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<style>
@page { size: 1280px 720px; margin: 0; }
html, body { margin: 0; padding: 0; background: white; }
.print-slide { width: 1280px; height: 720px; page-break-after: always; overflow: hidden; }
</style>
</head><body>${slidesHtml}</body></html>`);
    printWindow.document.close();
    printWindow.onload = () => { printWindow.print(); };
  }, [slides]);

  if (slides.length === 0) {
    return <UploadZone onUpload={handleUpload} loading={uploading} />;
  }

  const activeSlide = slides[activeIdx];

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-slides, #print-slides * { visibility: visible; }
          #print-slides { position: fixed; top: 0; left: 0; width: 100%; }
          .print-slide { page-break-after: always; width: 297mm; height: 167mm; }
        }
      `}</style>

      {/* Hidden print area */}
      <div id="print-slides" style={{ display: "none" }}>
        {slides.map((slide) => (
          <div key={slide.id} className="print-slide">
            <div style={{ transform: "scale(0.93)", transformOrigin: "top left" }}>
              <SlideRenderer slide={slide} />
            </div>
          </div>
        ))}
      </div>

      {/* Main UI */}
      <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#F1F2F7", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{
          height: 56, background: "#1E1E28", display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "0 20px", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/Payoneer_Master_Logo_OnDark_RGB.png" alt="Payoneer" style={{ height: 22 }} />
            <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.15)" }} />
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>Vibe Deck</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{slides.length} slides</span>
            <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)", margin: "0 4px" }} />
            <button
              onClick={() => { setSlides([]); setChatMessages([]); }}
              style={{
                all: "unset", cursor: "pointer", fontSize: 12, color: "rgba(255,255,255,0.6)",
                padding: "6px 12px", borderRadius: 6, transition: "background 0.1s",
              }}
            >
              New deck
            </button>
            <button
              onClick={handleExportPdf}
              style={{
                all: "unset", cursor: "pointer", fontSize: 13, fontWeight: 500,
                color: "rgba(255,255,255,0.85)", padding: "7px 14px", borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Export PDF
            </button>
            <button
              onClick={handleExportPptx}
              style={{
                all: "unset", cursor: "pointer", fontSize: 13, fontWeight: 600,
                color: "#fff", background: "#0033FF", padding: "7px 16px", borderRadius: 6,
              }}
            >
              Export PPTX
            </button>
          </div>
        </div>

        {error && (
          <div style={{ background: "#FFE0F7", padding: "10px 20px", fontSize: 13, color: "#1E1E28", borderBottom: "1px solid #FFCCF2" }}>
            ⚠ {error}
          </div>
        )}

        {/* Body */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Sidebar carousel */}
          <SlideCarousel slides={slides} active={activeIdx} onSelect={setActiveIdx} />

          {/* Center: main slide preview */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, overflow: "hidden" }}>
            {/* Slide nav */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <button
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                style={{
                  all: "unset", cursor: activeIdx === 0 ? "default" : "pointer",
                  width: 32, height: 32, borderRadius: 8, background: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: activeIdx === 0 ? 0.35 : 1,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 4L6 8l4 4" stroke="#1E1E28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span style={{ fontSize: 13, color: "#78787E", fontWeight: 500 }}>
                {activeIdx + 1} / {slides.length}
              </span>
              <button
                onClick={() => setActiveIdx((i) => Math.min(slides.length - 1, i + 1))}
                disabled={activeIdx === slides.length - 1}
                style={{
                  all: "unset", cursor: activeIdx === slides.length - 1 ? "default" : "pointer",
                  width: 32, height: 32, borderRadius: 8, background: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  opacity: activeIdx === slides.length - 1 ? 0.35 : 1,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4l4 4-4 4" stroke="#1E1E28" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Slide preview */}
            <div
              ref={mainSlideRef}
              data-slide-id={activeSlide.id}
              style={{
                width: "100%", maxWidth: 900,
                borderRadius: 12, overflow: "hidden",
                boxShadow: "0 4px 8px rgba(0,0,0,0.06), 0 24px 48px rgba(0,0,0,0.10)",
              }}
            >
              <SlideCanvas>
                <SlideRenderer slide={activeSlide} />
              </SlideCanvas>
            </div>

            {/* Template label */}
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{
                fontSize: 11, fontWeight: 600, color: "#78787E", textTransform: "uppercase",
                letterSpacing: "0.08em", background: "#fff", padding: "4px 10px", borderRadius: 99,
                border: "1px solid #E9E9E9",
              }}>
                {activeSlide.template.replace(/-/g, " ")}
              </span>
            </div>
          </div>

          {/* Chat panel */}
          <ChatPanel messages={chatMessages} onSend={handleChat} loading={chatLoading} />
        </div>
      </div>
    </>
  );
}
