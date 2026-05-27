"use client";
import SlideCanvas from "./slides/SlideCanvas";
import SlideRenderer from "./slides/SlideRenderer";
import type { Slide } from "@/types/slides";

interface Props {
  slides: Slide[];
  active: number;
  onSelect: (i: number) => void;
}

export default function SlideCarousel({ slides, active, onSelect }: Props) {
  return (
    <div style={{
      width: 220, background: "#1E1E28", overflowY: "auto",
      display: "flex", flexDirection: "column", gap: 8, padding: "12px 8px",
      flexShrink: 0,
    }}>
      {slides.map((slide, i) => (
        <button
          key={slide.id}
          onClick={() => onSelect(i)}
          style={{
            all: "unset", cursor: "pointer", borderRadius: 8,
            border: `2px solid ${active === i ? "#0033FF" : "transparent"}`,
            overflow: "hidden", flexShrink: 0,
          }}
        >
          {/* Slide number */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 6px" }}>
            <span style={{ fontSize: 11, color: active === i ? "#0033FF" : "rgba(255,255,255,0.4)", fontWeight: 600, minWidth: 20 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "capitalize" }}>
              {slide.template.replace(/-/g, " ")}
            </span>
          </div>
          {/* Thumbnail */}
          <div style={{ borderRadius: 4, overflow: "hidden" }}>
            <SlideCanvas>
              <SlideRenderer slide={slide} />
            </SlideCanvas>
          </div>
        </button>
      ))}
    </div>
  );
}
