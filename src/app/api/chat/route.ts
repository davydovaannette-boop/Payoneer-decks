import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { Slide, ChatMessage } from "@/types/slides";

const client = new Anthropic();

const SYSTEM = `You are a presentation designer for Payoneer — a global fintech brand.
You are helping a user refine their Payoneer-branded presentation.

Design rules (enforced):
- No italic text
- No decorative shapes (circles, stars) without purpose
- Secondary colors (Electric Blue, Neon Purple, Hazy Pink) are accents only — never full-slide backgrounds
- Charcoal (#1E1E28) and Pure White carry 70-90% of every layout
- Left-aligned text for LTR languages
- Never invent or change statistics

Available templates: cover, agenda, section-divider, section-content, content-three-up, pillars, big-stat, stats-yoy, quote, closing-cta

You respond in JSON with this structure:
{
  "message": "Brief friendly explanation of what you changed",
  "slideUpdates": [
    { "id": "slide-1", ...updatedFields }
  ]
}

slideUpdates is an array of partial slide objects — include only slides that need changes, and only the fields that changed (plus the id).
If the user is asking a question or giving general feedback without requesting specific changes, return empty slideUpdates: [].

Return ONLY the JSON object, no markdown fences.`;

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { slides, messages } = body as {
    slides: Slide[];
    messages: ChatMessage[];
  };

  if (!slides || !messages) return NextResponse.json({ error: "Missing slides or messages" }, { status: 400 });
  const history = messages.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  const slideSummary = slides
    .map((s) => `Slide ${s.pageNumber} (id: ${s.id}, template: ${s.template}): ${JSON.stringify(s)}`)
    .join("\n");

  const systemWithContext = `${SYSTEM}\n\nCurrent slides:\n${slideSummary}`;

  const msg = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: systemWithContext,
    messages: history,
  });

  const text = msg.content[0].type === "text" ? msg.content[0].text : "{}";

  try {
    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
    const result = JSON.parse(cleaned);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ message: text, slideUpdates: [] });
  }
}
