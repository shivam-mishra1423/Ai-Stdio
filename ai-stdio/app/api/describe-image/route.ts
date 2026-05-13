import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { base64, mediaType } = await req.json();
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY!, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 1024, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mediaType, data: base64 } }, { type: "text", text: "Describe this image in detail in Hindi and English both." }] }] }),
  });
  const data = await res.json();
  return NextResponse.json({ description: data.content[0].text });
}
