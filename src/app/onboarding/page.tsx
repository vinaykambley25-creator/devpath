import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { OnboardingClient } from "@/components/OnboardingClient";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  const tracks = await prisma.careerTrack.findMany({
    where: { published: true },
    orderBy: { orderIndex: "asc" },
    select: { slug: true, name: true, tagline: true, accentColor: true },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Personal Setup</span>
        <h1 className="mt-2 text-3xl font-extrabold text-white">Welcome, {user.name.split(" ")[0]}! Let&apos;s Design Your Learning Plan</h1>
        <p className="mt-2 text-sm text-slate-400">
          Your answers configure your starting stage, recommended lessons, weekly goals, and AI tutor context.
        </p>
      </div>
      <OnboardingClient tracks={tracks} initialTrackSlug={user.profile?.careerGoalSlug || "full-stack-developer"} />
    </div>
  );
}
