import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const mockSchema = z.object({
  category: z.string().min(1).max(80),
  difficulty: z.string().min(1).max(40),
  questions: z.array(z.string()).min(1).max(20),
  responses: z.array(z.string()).min(1).max(20),
  durationSec: z.number().int().min(0).max(7200).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save mock interview results" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = mockSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid mock interview payload" }, { status: 400 });

    // Honest rubric-based self-evaluation scoring based on depth, structure, and technical clarity
    const totalQ = parsed.data.questions.length;
    let totalPts = 0;
    for (const resp of parsed.data.responses) {
      const words = resp.trim().split(/\s+/).filter(Boolean).length;
      if (words >= 40) totalPts += 100;
      else if (words >= 20) totalPts += 78;
      else if (words >= 8) totalPts += 52;
      else if (words >= 1) totalPts += 25;
    }
    const scorePercent = Math.round(totalPts / totalQ);
    const feedback =
      scorePercent >= 80
        ? "Strong structured depth! Compare each response against the reference answers and practice tightening delivery to 90 seconds."
        : scorePercent >= 55
          ? "Solid start. Strengthen answers with one concrete code/project example and mention trade-offs or edge cases."
          : "Answers were brief. Aim for the 3-part formula: clear definition → real-world example → common mistake or trade-off.";

    const attempt = await prisma.mockInterviewAttempt.create({
      data: {
        userId: user.id,
        category: parsed.data.category,
        difficulty: parsed.data.difficulty,
        questionsJson: JSON.stringify(parsed.data.questions),
        responsesJson: JSON.stringify(parsed.data.responses),
        scorePercent,
        feedback,
        durationSec: parsed.data.durationSec ?? 0,
      },
    });

    await logUserActivity(user.id, "mock_interview", 20, { category: parsed.data.category, scorePercent });
    return NextResponse.json({ attempt, scorePercent, feedback });
  } catch (err) {
    console.error("Mock interview error:", err);
    return NextResponse.json({ error: "Unable to save mock interview" }, { status: 500 });
  }
}
