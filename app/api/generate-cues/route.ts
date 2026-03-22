import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { buildCuePrompt, parseCueSets, SYSTEM_PROMPT } from "@/lib/prompts";
import { GenerateRequest } from "@/lib/types";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const body: GenerateRequest = await req.json();
    const { poses, theme } = body;

    if (!poses?.length || !theme) {
      return NextResponse.json(
        { error: "poses and theme are required" },
        { status: 400 }
      );
    }

    const userPrompt = buildCuePrompt(poses, theme);

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      temperature: 0.7,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const raw =
      message.content[0].type === "text" ? message.content[0].text : "";

    const cueSets = parseCueSets(raw);

    return NextResponse.json({ cueSets });
  } catch (err) {
    console.error("Generate cues error:", err);
    return NextResponse.json(
      { error: "Failed to generate cues" },
      { status: 500 }
    );
  }
}
