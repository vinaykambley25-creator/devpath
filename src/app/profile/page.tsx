import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileClient } from "@/components/ProfileClient";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  const tracks = await prisma.careerTrack.findMany({
    where: { published: true },
    orderBy: { orderIndex: "asc" },
    select: { slug: true, name: true },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Account &amp; Portfolio Links</span>
        <h1 className="mt-2 text-3xl font-extrabold text-white">Your Developer Profile</h1>
        <p className="mt-1 text-sm text-slate-400">Adding your GitHub, LinkedIn, and Portfolio links updates your Job Readiness score live.</p>
      </div>

      <ProfileClient
        tracks={tracks}
        user={{
          name: user.name,
          email: user.email,
          role: user.role,
          bio: user.profile?.bio || "",
          githubUrl: user.profile?.githubUrl || "",
          linkedinUrl: user.profile?.linkedinUrl || "",
          portfolioUrl: user.profile?.portfolioUrl || "",
          dailyStudyHours: user.profile?.dailyStudyHours || 2,
          careerGoalSlug: user.profile?.careerGoalSlug || "full-stack-developer",
        }}
      />
    </div>
  );
}
