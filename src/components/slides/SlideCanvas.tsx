"use client";
import { useRef, useEffect, useState } from "react";

interface Props {
  scale?: number;
  children: React.ReactNode;
  className?: string;
}

export default function SlideCanvas({ scale, children, className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [autoScale, setAutoScale] = useState(scale ?? 1);

  useEffect(() => {
    if (scale !== undefined) return;
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setAutoScale(el.clientWidth / 1280);
    });
    ro.observe(el);
    setAutoScale(el.clientWidth / 1280);
    return () => ro.disconnect();
  }, [scale]);

  const s = scale ?? autoScale;

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ width: "100%", paddingTop: `${(720 / 1280) * 100}%`, position: "relative", overflow: "hidden" }}
    >
      <div
        className="slide-canvas"
        style={{ position: "absolute", top: 0, left: 0, transform: `scale(${s})` }}
      >
        {children}
      </div>
    </div>
  );
}
