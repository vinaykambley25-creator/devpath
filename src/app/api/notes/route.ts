import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const noteSchema = z.object({
  lessonId: z.string().min(1),
  content: z.string().max(10000).optional(),
  toggleBookmark: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save notes & bookmarks" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = noteSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    if (parsed.data.toggleBookmark) {
      const existing = await prisma.bookmark.findUnique({
        where: { userId_lessonId: { userId: user.id, lessonId: parsed.data.lessonId } },
      });
      if (existing) {
        await prisma.bookmark.delete({ where: { id: existing.id } });
        return NextResponse.json({ bookmarked: false });
      }
      await prisma.bookmark.create({ data: { userId: user.id, lessonId: parsed.data.lessonId } });
      return NextResponse.json({ bookmarked: true });
    }

    const note = await prisma.note.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: parsed.data.lessonId } },
      update: { content: parsed.data.content ?? "" },
      create: { userId: user.id, lessonId: parsed.data.lessonId, content: parsed.data.content ?? "" },
    });

    await logUserActivity(user.id, "note_saved", 5, { lessonId: parsed.data.lessonId });
    return NextResponse.json({ note });
  } catch (err) {
    console.error("Note error:", err);
    return NextResponse.json({ error: "Unable to save note" }, { status: 500 });
  }
}
