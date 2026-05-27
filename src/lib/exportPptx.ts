import PptxGenJS from "pptxgenjs";
import type { Slide } from "@/types/slides";

const C = {
  charcoal: "1E1E28",
  white: "FFFFFF",
  electric: "0033FF",
  purple: "C1B1FF",
  pink: "FFCCF2",
  surface: "F1F2F7",
  muted: "78787E",
};

function logoPath(dark: boolean) {
  return dark
    ? "/logos/Payoneer_Master_Logo_OnDark_RGB.png"
    : "/logos/Payoneer_Master_Logo_OnWhite_RGB.png";
}

async function fetchAsBase64(url: string): Promise<string> {
  try {
    const res = await fetch(url);
    const buf = await res.arrayBuffer();
    const b64 = Buffer.from(buf).toString("base64");
    const mime = url.endsWith(".png") ? "image/png" : "image/jpeg";
    return `data:${mime};base64,${b64}`;
  } catch {
    return "";
  }
}

export async function exportToPptx(slides: Slide[], baseUrl: string): Promise<Buffer> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";
  pptx.author = "Vibe Deck";
  pptx.company = "Payoneer";

  const logoDark = await fetchAsBase64(`${baseUrl}/logos/Payoneer_Master_Logo_OnDark_RGB.png`);
  const logoLight = await fetchAsBase64(`${baseUrl}/logos/Payoneer_Master_Logo_OnWhite_RGB.png`);

  for (const slide of slides) {
    const s = pptx.addSlide();
    const dark = slide.template === "cover" || slide.template === "big-stat" || slide.template === "closing-cta";
    const bg = dark ? C.charcoal : C.white;
    s.background = { color: bg };

    // Logo
    if (logoDark || logoLight) {
      s.addImage({ data: dark ? logoDark : logoLight, x: 0.67, y: 0.58, h: 0.28 });
    }

    // Page number
    s.addText(String(slide.pageNumber).padStart(2, "0"), {
      x: 12.5, y: 0.58, w: 0.8, h: 0.2, fontSize: 9,
      color: dark ? "80808080" : C.muted, bold: true, align: "right",
    });

    switch (slide.template) {
      case "cover":
        if (slide.subtitle) s.addText(slide.subtitle, { x: 0.67, y: 2.8, w: 11.5, h: 0.3, fontSize: 9, bold: true, color: C.purple, charSpacing: 3 });
        s.addText(slide.title, { x: 0.67, y: 3.2, w: 11, h: 2.5, fontSize: 64, bold: true, color: C.white, lineSpacingMultiple: 0.95 });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: "80808060" });
        if (slide.date) s.addText(slide.date, { x: 12.0, y: 6.8, w: 1.3, h: 0.25, fontSize: 9, color: "80808060", align: "right" });
        break;

      case "section-divider":
        if (slide.eyebrow) {
          s.addShape(pptx.ShapeType.rect, { x: 0.67, y: 2.8, w: 0.5, h: 0.02, fill: { color: C.electric } });
          s.addText(slide.eyebrow, { x: 1.3, y: 2.7, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.electric, charSpacing: 3 });
        }
        s.addText(slide.line1 + (slide.line2 ? "\n" + slide.line2 : ""), {
          x: 0.67, y: 3.0, w: 11, h: 3.0, fontSize: 58, bold: true, color: C.charcoal, lineSpacingMultiple: 0.95,
        });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "section-content":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 0.67, y: 1.5, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.electric, charSpacing: 3 });
        s.addText(slide.title, { x: 0.67, y: 1.8, w: 10, h: 1.2, fontSize: 36, bold: true, color: C.charcoal, lineSpacingMultiple: 1.0 });
        if (slide.subtitle) s.addText(slide.subtitle, { x: 0.67, y: 3.1, w: 9, h: 0.6, fontSize: 15, color: "4B4B53" });
        s.addText(slide.body, { x: 0.67, y: 3.8, w: 6.5, h: 2.5, fontSize: 11, color: C.charcoal, lineSpacingMultiple: 1.4, wrap: true });
        if (slide.statFig) {
          s.addShape(pptx.ShapeType.roundRect, { x: 7.6, y: 3.6, w: 4.7, h: 2.8, fill: { color: "F1F2F7" }, rectRadius: 0.16 });
          if (slide.statLabel) s.addText(slide.statLabel, { x: 7.9, y: 3.8, w: 4, h: 0.2, fontSize: 8, bold: true, color: C.muted, charSpacing: 2 });
          s.addText(slide.statFig, { x: 7.9, y: 4.1, w: 4, h: 1.0, fontSize: 36, bold: true, color: C.electric });
          if (slide.statDesc) s.addText(slide.statDesc, { x: 7.9, y: 5.2, w: 4, h: 1.0, fontSize: 10, color: C.charcoal, wrap: true });
        }
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "content-three-up":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 0.67, y: 1.5, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.electric, charSpacing: 3 });
        s.addText(slide.title, { x: 0.67, y: 1.8, w: 10.5, h: 1.1, fontSize: 36, bold: true, color: C.charcoal });
        slide.items.forEach((item, idx) => {
          const x = 0.67 + idx * 4.33;
          s.addText(item.num, { x, y: 3.4, w: 1, h: 0.6, fontSize: 24, bold: true, color: C.electric });
          s.addShape(pptx.ShapeType.rect, { x, y: 4.1, w: 0.35, h: 0.02, fill: { color: C.charcoal } });
          s.addText(item.title, { x, y: 4.2, w: 4, h: 0.7, fontSize: 15, bold: true, color: C.charcoal });
          s.addText(item.body, { x, y: 5.0, w: 4, h: 1.6, fontSize: 10, color: C.charcoal, lineSpacingMultiple: 1.4, wrap: true });
        });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "pillars":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 0.67, y: 1.5, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.electric, charSpacing: 3 });
        s.addText(slide.title, { x: 0.67, y: 1.8, w: 10, h: 1.0, fontSize: 32, bold: true, color: C.charcoal });
        slide.pillars.slice(0, 4).forEach((p, idx) => {
          const x = 0.67 + idx * 3.1;
          s.addShape(pptx.ShapeType.roundRect, { x, y: 3.2, w: 2.9, h: 3.2, fill: { color: "F1F2F7" }, rectRadius: 0.16 });
          s.addShape(pptx.ShapeType.roundRect, { x: x + 0.2, y: 3.4, w: 0.56, h: 0.56, fill: { color: C.charcoal }, rectRadius: 0.08 });
          s.addText(p.title, { x: x + 0.2, y: 4.1, w: 2.5, h: 0.6, fontSize: 13, bold: true, color: C.charcoal });
          s.addText(p.body, { x: x + 0.2, y: 4.8, w: 2.5, h: 1.5, fontSize: 9, color: "4B4B53", lineSpacingMultiple: 1.4, wrap: true });
        });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "big-stat":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 0.67, y: 1.5, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.purple, charSpacing: 3 });
        s.addText((slide.figurePrefix ?? "") + slide.figure + (slide.figureSuffix ?? ""), {
          x: 0.67, y: 2.0, w: 6.5, h: 4.0, fontSize: 120, bold: true, color: C.white, lineSpacingMultiple: 0.9,
        });
        s.addText(slide.title, { x: 7.6, y: 2.8, w: 5, h: 1.0, fontSize: 22, bold: true, color: C.white });
        s.addText(slide.body, { x: 7.6, y: 3.9, w: 5, h: 1.5, fontSize: 11, color: "B8B8C0", lineSpacingMultiple: 1.4, wrap: true });
        if (slide.chip) {
          s.addShape(pptx.ShapeType.roundRect, { x: 7.6, y: 5.5, w: 2, h: 0.3, line: { color: C.white, width: 1 }, fill: { type: "none" }, rectRadius: 0.15 });
          s.addText(slide.chip, { x: 7.6, y: 5.52, w: 2, h: 0.26, fontSize: 9, color: C.white, align: "center" });
        }
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: "80808060" });
        break;

      case "stats-yoy":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 0.67, y: 1.5, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.electric, charSpacing: 3 });
        s.addText(slide.title, { x: 0.67, y: 1.8, w: 10, h: 1.0, fontSize: 36, bold: true, color: C.charcoal });
        slide.stats.forEach((st, idx) => {
          const x = 0.67 + idx * 4.33;
          s.addShape(pptx.ShapeType.rect, { x, y: 3.4, w: 4.0, h: 0.02, fill: { color: "E9E9E9" } });
          s.addText(st.figure, { x, y: 3.5, w: 4, h: 1.0, fontSize: 46, bold: true, color: C.electric });
          s.addText(st.label, { x, y: 4.6, w: 4, h: 0.5, fontSize: 12, bold: true, color: C.charcoal });
          if (st.yoy) {
            const chipColor = st.trend === "down" ? "FFE0F7" : "D5CBFF";
            s.addShape(pptx.ShapeType.roundRect, { x, y: 5.2, w: 1.2, h: 0.28, fill: { color: chipColor }, rectRadius: 0.14 });
            s.addText(`${st.trend === "down" ? "↓" : "↑"} ${st.yoy}`, { x, y: 5.21, w: 1.2, h: 0.26, fontSize: 9, bold: true, color: C.charcoal, align: "center" });
          }
        });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "quote":
        s.background = { color: "F1F2F7" };
        s.addText('"', { x: 0.67, y: 1.6, w: 2, h: 1.2, fontSize: 72, bold: true, color: C.electric });
        s.addText(slide.quote, { x: 0.67, y: 2.6, w: 10, h: 2.8, fontSize: 26, bold: true, color: C.charcoal, lineSpacingMultiple: 1.3, wrap: true });
        s.addShape(pptx.ShapeType.rect, { x: 0.67, y: 5.6, w: 0.4, h: 0.02, fill: { color: C.electric } });
        s.addText(slide.attribution, { x: 1.2, y: 5.5, w: 7, h: 0.3, fontSize: 12, bold: true, color: C.charcoal });
        if (slide.company) s.addText(slide.company, { x: 1.2, y: 5.85, w: 7, h: 0.25, fontSize: 10, color: C.muted });
        s.addText(slide.footer ?? "Confidential", { x: 0.67, y: 6.8, w: 8, h: 0.25, fontSize: 9, color: C.muted });
        break;

      case "closing-cta":
        if (slide.eyebrow) s.addText(slide.eyebrow, { x: 1.3, y: 2.6, w: 8, h: 0.25, fontSize: 9, bold: true, color: C.white, charSpacing: 3 });
        s.addShape(pptx.ShapeType.rect, { x: 0.67, y: 2.65, w: 0.48, h: 0.02, fill: { color: C.purple } });
        s.addText(slide.title + (slide.titleEm ? " " + slide.titleEm : ""), {
          x: 0.67, y: 3.0, w: 11, h: 3.2, fontSize: 58, bold: true, color: C.white, lineSpacingMultiple: 0.95,
        });
        if (slide.subtitle) s.addText(slide.subtitle, { x: 0.67, y: 6.1, w: 7, h: 0.5, fontSize: 14, color: "FFFFFFCC" });
        s.addText(slide.link ?? "payoneer.com", { x: 0.67, y: 6.8, w: 4, h: 0.25, fontSize: 9, color: "FFFFFFCC" });
        s.addText(slide.footer ?? "© 2026 Payoneer Inc. · Confidential", { x: 8, y: 6.8, w: 4.6, h: 0.25, fontSize: 9, color: "80808060", align: "right" });
        break;
    }
  }

  const buf = await pptx.stream();
  return buf as Buffer;
}
