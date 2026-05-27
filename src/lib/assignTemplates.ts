import type { Slide } from "@/types/slides";
import type { ParsedSlide } from "./parsePptx";

function uid() { return Math.random().toString(36).slice(2, 9); }
const FOOTER = "Confidential";

export function assignTemplates(rawSlides: ParsedSlide[]): Slide[] {
  const total = rawSlides.length;
  return rawSlides.map((s, i) => assignTemplate(s, i, total));
}

function clean(texts: string[]): string[] {
  return texts.map(t => t.trim()).filter(t => t.length > 1);
}

function isNumeric(t: string) {
  return /^[\$€£¥]?[\d,\.]+[BMKbmk%\+x]?$/.test(t.trim());
}

function hasLongText(texts: string[]) {
  return texts.some(t => t.split(" ").length > 12);
}

function assignTemplate(slide: ParsedSlide, idx: number, total: number): Slide {
  const texts = clean(slide.texts);
  const raw = texts.join(" ").toLowerCase();
  const isFirst = idx === 0;
  const isLast = idx === total - 1;
  const title = texts[0] ?? "Untitled";
  const rest = texts.slice(1);
  const pg = idx + 1;

  // ── First slide → cover ──
  if (isFirst) {
    return {
      id: uid(), template: "cover", pageNumber: pg, footer: FOOTER,
      title,
      subtitle: rest[0] ?? undefined,
      date: rest.find(t => /\d{4}|q[1-4]|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i.test(t)),
    };
  }

  // ── Last slide → closing-cta ──
  if (isLast || /thank you|questions\??$|get in touch|contact us|next steps/.test(raw)) {
    const lines = title.split(/[.,!?]/);
    return {
      id: uid(), template: "closing-cta", pageNumber: pg, footer: FOOTER,
      eyebrow: "Thank you",
      title: lines[0] ?? title,
      titleEm: lines[1]?.trim() ?? undefined,
      subtitle: rest[0] ?? "Questions? Comments? Reach out anytime.",
      link: "payoneer.com",
    };
  }

  // ── Agenda ──
  if (/agenda|table of contents|overview|what we.ll cover|today.s (session|agenda|topics)|outline/.test(raw)) {
    const items = rest.filter(t => !isNumeric(t) && t.split(" ").length <= 8);
    return {
      id: uid(), template: "agenda", pageNumber: pg, footer: FOOTER,
      title,
      items: items.slice(0, 6).map((t, i) => ({ number: String(i + 1).padStart(2, "0"), title: t })),
      presenter: undefined,
    };
  }

  // ── Quote ──
  const quoteText = texts.find(t => (t.startsWith('"') || t.startsWith('“') || t.startsWith("'")) && t.split(" ").length > 6);
  if (quoteText) {
    const attribution = rest.find(t => t !== quoteText && t.split(" ").length <= 6) ?? "Customer";
    return {
      id: uid(), template: "quote", pageNumber: pg, footer: FOOTER,
      quote: quoteText.replace(/^["“]/, "").replace(/["”]$/, ""),
      attribution,
      company: rest.find(t => t !== quoteText && t !== attribution),
    };
  }

  // ── Big stat: one dominant number ──
  const numericTexts = texts.filter(isNumeric);
  if (numericTexts.length === 1 && texts.length <= 6) {
    const num = numericTexts[0];
    const prefixMatch = num.match(/^([\$€£¥])/);
    const suffixMatch = num.match(/([BMKbmk%\+x])$/);
    const figure = num.replace(/^[\$€£¥]/, "").replace(/[BMKbmk%\+x]$/, "");
    const nonNum = texts.filter(t => !isNumeric(t));
    return {
      id: uid(), template: "big-stat", pageNumber: pg, footer: FOOTER,
      eyebrow: "By the numbers",
      figurePrefix: prefixMatch?.[1],
      figure,
      figureSuffix: suffixMatch?.[1],
      title: nonNum[0] ?? "Key metric",
      body: nonNum.slice(1).join(" ") || "Performance highlight for this period.",
      chip: undefined,
    };
  }

  // ── Stats YoY: 2-4 numbers ──
  if (numericTexts.length >= 2 && numericTexts.length <= 4 && texts.length <= 14) {
    const nonNum = texts.filter(t => !isNumeric(t));
    const stats = numericTexts.map((figure, i) => ({
      figure,
      label: nonNum[i] ?? `Metric ${i + 1}`,
      trend: "up" as const,
    }));
    return {
      id: uid(), template: "stats-yoy", pageNumber: pg, footer: FOOTER,
      eyebrow: "Performance",
      title: title && !isNumeric(title) ? title : "Key metrics",
      stats,
    };
  }

  // ── Section divider: very short content ──
  const wordCount = raw.split(/\s+/).length;
  if (wordCount <= 12 || (texts.length <= 2 && !hasLongText(texts))) {
    const words = title.split(" ");
    const mid = Math.ceil(words.length / 2);
    return {
      id: uid(), template: "section-divider", pageNumber: pg, footer: FOOTER,
      eyebrow: rest[0] && rest[0].split(" ").length <= 5 ? rest[0] : undefined,
      line1: words.slice(0, mid).join(" "),
      line2: words.length > 4 ? words.slice(mid).join(" ") : undefined,
    };
  }

  // ── Pillars: 4 roughly equal short items ──
  const shortItems = rest.filter(t => t.split(" ").length <= 10);
  if (shortItems.length >= 4 && !hasLongText(rest)) {
    const pillarsToUse = shortItems.slice(0, 4);
    return {
      id: uid(), template: "pillars", pageNumber: pg, footer: FOOTER,
      eyebrow: "Our approach",
      title,
      pillars: pillarsToUse.map(t => ({
        title: t.split(".")[0].trim(),
        body: t.includes(".") ? t.split(".").slice(1).join(".").trim() : t,
      })),
    };
  }

  // ── Content three-up: 3 items ──
  if (shortItems.length === 3 || (shortItems.length >= 3 && texts.length <= 8 && !hasLongText(rest))) {
    const items = shortItems.slice(0, 3);
    return {
      id: uid(), template: "content-three-up", pageNumber: pg, footer: FOOTER,
      eyebrow: rest.find(t => t.split(" ").length <= 5) ?? undefined,
      title,
      items: items.map((t, i) => ({
        num: String(i + 1).padStart(2, "0"),
        title: t.split(":")[0].trim(),
        body: t.includes(":") ? t.split(":").slice(1).join(":").trim() : t,
      })),
    };
  }

  // ── Default: section content ──
  const bodyParagraphs = rest.filter(t => !isNumeric(t));
  const statFig = rest.find(isNumeric);
  return {
    id: uid(), template: "section-content", pageNumber: pg, footer: FOOTER,
    eyebrow: bodyParagraphs.length > 2 ? bodyParagraphs[0].split(" ").slice(0, 4).join(" ") : undefined,
    title,
    subtitle: bodyParagraphs[0] && bodyParagraphs[0].split(" ").length <= 15 ? bodyParagraphs[0] : undefined,
    body: bodyParagraphs.slice(bodyParagraphs[0]?.split(" ").length <= 15 ? 1 : 0).join("\n") || rest.join("\n"),
    statFig,
    statLabel: statFig ? "Key figure" : undefined,
    statDesc: undefined,
  };
}

// ── Conversion: change template while preserving as much content as possible ──
export function convertSlide(slide: Slide, newTemplate: Slide["template"]): Slide {
  if (slide.template === newTemplate) return slide;

  const base = { id: slide.id, pageNumber: slide.pageNumber, footer: slide.footer ?? FOOTER };

  // Extract common content from old slide
  const s = slide as unknown as Record<string, unknown>;
  const title = (s.title as string) ?? (s.line1 as string) ?? "Title";
  const subtitle = (s.subtitle as string) ?? (s.line2 as string) ?? undefined;
  const body = (s.body as string) ?? "";
  const eyebrow = (s.eyebrow as string) ?? undefined;

  switch (newTemplate) {
    case "cover": return { ...base, template: "cover", title, subtitle, date: undefined };
    case "agenda": return { ...base, template: "agenda", title, items: [{ number: "01", title: subtitle ?? "Item one" }] };
    case "section-divider": return { ...base, template: "section-divider", eyebrow, line1: title, line2: subtitle };
    case "section-content": return { ...base, template: "section-content", eyebrow, title, subtitle, body: body || "Add your content here." };
    case "content-three-up": return { ...base, template: "content-three-up", eyebrow, title, items: [{ num: "01", title: "First point", body: "Description." }, { num: "02", title: "Second point", body: "Description." }, { num: "03", title: "Third point", body: "Description." }] };
    case "pillars": return { ...base, template: "pillars", eyebrow, title, pillars: [{ title: "Pillar one", body: "Description." }, { title: "Pillar two", body: "Description." }, { title: "Pillar three", body: "Description." }, { title: "Pillar four", body: "Description." }] };
    case "big-stat": return { ...base, template: "big-stat", eyebrow, figure: "42", figureSuffix: "%", title: subtitle ?? title, body: body || "Context for this metric." };
    case "stats-yoy": return { ...base, template: "stats-yoy", eyebrow, title, stats: [{ figure: "—", label: "Metric one" }, { figure: "—", label: "Metric two" }, { figure: "—", label: "Metric three" }] };
    case "quote": return { ...base, template: "quote", quote: body || subtitle || "Quote text goes here.", attribution: "Customer name" };
    case "closing-cta": return { ...base, template: "closing-cta", eyebrow: "Thank you", title, titleEm: undefined, subtitle: subtitle ?? "Reach out anytime.", link: "payoneer.com" };
  }
}
