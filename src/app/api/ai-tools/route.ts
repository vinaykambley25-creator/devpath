import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { checkToolRateLimit, executeAiTool } from "@/lib/ai-tools-engine";

const schema = z.object({
  tool: z.enum(["prompt", "explain", "debug", "review", "tests", "resume"]),
  input: z.string().trim().min(3, "Enter at least 3 characters").max(6000),
  extra: z.string().max(300).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser().catch(() => null);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkToolRateLimit(user?.id || `guest:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Hourly AI tools rate limit reached. Please pause briefly and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid tool input" },
        { status: 400 }
      );
    }

    const result = await executeAiTool(parsed.data);
    return NextResponse.json({ result, remaining: rate.remaining });
  } catch (err) {
    console.error("AI tool error:", err);
    return NextResponse.json({ error: "Unable to run tool right now" }, { status: 500 });
  }
}
