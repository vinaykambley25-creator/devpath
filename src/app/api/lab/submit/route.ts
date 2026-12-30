import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const submitSchema = z.object({
  exerciseId: z.string().min(1),
  code: z.string().max(30000),
  passed: z.boolean(),
  passedCount: z.number().int().min(0),
  totalCount: z.number().int().min(0),
  outputLog: z.string().max(8000).optional(),
  errorLog: z.string().max(8000).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save submissions" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = submitSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });

    const ex = await prisma.codeExercise.findUnique({ where: { id: parsed.data.exerciseId } });
    if (!ex) return NextResponse.json({ error: "Exercise not found" }, { status: 404 });

    const submission = await prisma.exerciseSubmission.create({
      data: {
        userId: user.id,
        exerciseId: ex.id,
        code: parsed.data.code,
        passed: parsed.data.passed,
        passedCount: parsed.data.passedCount,
        totalCount: parsed.data.totalCount,
        outputLog: parsed.data.outputLog ?? "",
        errorLog: parsed.data.errorLog ?? "",
      },
    });

    if (parsed.data.passed) {
      await logUserActivity(user.id, "exercise_pass", 20, { exerciseSlug: ex.slug });
    }

    return NextResponse.json({ submission });
  } catch (err) {
    console.error("Lab submit error:", err);
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
