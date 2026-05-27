import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { parsePptx } from "@/lib/parsePptx";
import type { Slide } from "@/types/slides";

const client = new Anthropic();

const SYSTEM = `You are a presentation designer for Payoneer — a global fintech brand.
Your job: take raw text extracted from presentation slides and transform it into well-structured Payoneer-branded slide data.

Design rules:
- Payoneer brand: B&W is 70-90% of every layout; Electric Blue (#0033FF) for CTAs and emphasis only
- No italic text. No decorative circles. Keep copy concise and confident.
- Never invent statistics. Keep the original numbers. Rephrase for clarity only.

Available templates and when to use them:
- "cover": title slides, opening slides
- "agenda": table of contents, agenda, overview lists
- "section-divider": section break slides, chapter titles (big bold statement)
- "section-content": main content slide with text + optional stat callout on the right
- "content-three-up": exactly 3 key points, features, or capabilities in columns
- "pillars": 4 brand values, principles, or pillars
- "big-stat": one dominant number/metric with context
- "stats-yoy": exactly 3 metrics/KPIs, optionally with YoY growth
- "quote": customer testimonial, quote, or pull quote
- "closing-cta": thank you, closing, final slide

Return a valid JSON array of slide objects. Each object must have:
- id: unique string (e.g. "slide-1")
- template: one of the template names above
- pageNumber: integer starting from 1
- footer: "Confidential" (default)
- template-specific fields as described below

Template field requirements:
cover: { subtitle?, title, date?, confidential? }
agenda: { title, items: [{number, title, time?}], presenter? }
section-divider: { eyebrow?, sectionNum?, line1, line2? }
section-content: { eyebrow?, title, subtitle?, body (use \\n for paragraph breaks), statLabel?, statFig?, statDesc? }
content-three-up: { eyebrow?, title, subtitle?, items: [{num: "01", title, body}] }
pillars: { eyebrow?, title, pillars: [{title, body}] }
big-stat: { eyebrow?, figurePrefix?, figure, figureSuffix?, title, body, chip? }
stats-yoy: { eyebrow?, title, stats: [{figure, label, yoy?, trend?: "up"|"down"}] }
quote: { quote, attribution, company? }
closing-cta: { eyebrow?, title, titleEm?, subtitle?, link? }

Return ONLY the JSON array, no markdown fences, no explanation.`;

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request — send a multipart/form-data request with a 'file' field." }, { status: 400 });
  }
  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

  const buf = await file.arrayBuffer();
  let rawSlides: { index: number; texts: string[]; raw: string }[] = [];

  try {
    rawSlides = await parsePptx(buf);
  } catch {
    return NextResponse.json({ error: "Could not parse file. Make sure it is a .pptx file." }, { status: 400 });
  }

  if (rawSlides.length === 0) {
    return NextResponse.json({ error: "No slides found in the file." }, { status: 400 });
  }

  const slideText = rawSlides
    .map((s) => `--- SLIDE ${s.index} ---\n${s.texts.join("\n")}`)
    .join("\n\n");

  const msg = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    system: SYSTEM,
    messages: [{ role: "user", content: `Transform these ${rawSlides.length} slides into Payoneer-branded slide data:\n\n${slideText}` }],
  });

  const text = msg.content[0].type === "text" ? msg.content[0].text : "";

  let slides: Slide[] = [];
  try {
    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
    slides = JSON.parse(cleaned);
  } catch {
    return NextResponse.json({ error: "Failed to parse AI response", raw: text }, { status: 500 });
  }

  return NextResponse.json({ slides });
}
