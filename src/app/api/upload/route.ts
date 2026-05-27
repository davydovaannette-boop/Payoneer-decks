import { NextRequest, NextResponse } from "next/server";
import { parsePptx } from "@/lib/parsePptx";
import { assignTemplates } from "@/lib/assignTemplates";

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Send a multipart/form-data request with a 'file' field." }, { status: 400 });
  }

  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file provided." }, { status: 400 });

  const buf = await file.arrayBuffer();
  let rawSlides;
  try {
    rawSlides = await parsePptx(buf);
  } catch {
    return NextResponse.json({ error: "Could not parse file — make sure it is a .pptx file." }, { status: 400 });
  }

  if (rawSlides.length === 0) {
    return NextResponse.json({ error: "No slides found in the file." }, { status: 400 });
  }

  const slides = assignTemplates(rawSlides);
  return NextResponse.json({ slides });
}
