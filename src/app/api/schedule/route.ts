import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  title: z.string().trim().min(2).max(160),
  targetType: z.enum(["daily", "weekly", "milestone"]).default("daily"),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

const patchSchema = z.object({
  id: z.string().min(1),
  completed: z.boolean(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid goal input" }, { status: 400 });

  const goal = await prisma.learningSchedule.create({
    data: {
      userId: user.id,
      title: parsed.data.title,
      targetType: parsed.data.targetType,
      dueDate: parsed.data.dueDate || new Date().toISOString().slice(0, 10),
    },
  });
  return NextResponse.json({ goal }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });

  const updated = await prisma.learningSchedule.updateMany({
    where: { id: parsed.data.id, userId: user.id },
    data: { completed: parsed.data.completed },
  });
  if (updated.count === 0) return NextResponse.json({ error: "Goal not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await prisma.learningSchedule.deleteMany({ where: { id, userId: user.id } });
  return NextResponse.json({ ok: true });
}
