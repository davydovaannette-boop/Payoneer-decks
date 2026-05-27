import JSZip from "jszip";

export interface ParsedSlide {
  index: number;
  texts: string[];
  raw: string;
}

export async function parsePptx(buffer: ArrayBuffer): Promise<ParsedSlide[]> {
  const zip = await JSZip.loadAsync(buffer);
  const slides: ParsedSlide[] = [];

  for (let i = 1; i <= 200; i++) {
    const f = zip.file(`ppt/slides/slide${i}.xml`);
    if (!f) break;
    const xml = await f.async("string");
    const texts = extractTexts(xml);
    if (texts.length > 0) slides.push({ index: i, texts, raw: texts.join(" ") });
  }
  return slides;
}

function extractTexts(xml: string): string[] {
  const tagRegex = /<a:t[^>]*>([\s\S]*?)<\/a:t>/g;
  const matches = xml.matchAll(tagRegex);
  return Array.from(matches)
    .map((m) =>
      m[1]
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .trim()
    )
    .filter(Boolean);
}
