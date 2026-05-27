import { NextRequest, NextResponse } from "next/server";
import { exportToPptx } from "@/lib/exportPptx";
import type { Slide } from "@/types/slides";

export async function POST(req: NextRequest) {
  const { slides, format, baseUrl } = (await req.json()) as {
    slides: Slide[];
    format: "pptx";
    baseUrl: string;
  };

  if (format === "pptx") {
    const buf = await exportToPptx(slides, baseUrl);
    return new NextResponse(buf as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": 'attachment; filename="payoneer-deck.pptx"',
      },
    });
  }

  return NextResponse.json({ error: "Unsupported format" }, { status: 400 });
}
