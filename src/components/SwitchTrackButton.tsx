"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";

export function SwitchTrackButton({
  trackSlug,
  isActive,
  isLoggedIn,
}: {
  trackSlug: string;
  isActive: boolean;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(isActive);

  async function handleSwitch() {
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ careerGoalSlug: trackSlug }),
    });
    setLoading(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      disabled={loading || saved}
      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition cursor-pointer ${
        saved
          ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
          : "gradient-btn text-white"
      }`}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : saved ? (
        <>
          <CheckCircle2 className="h-4 w-4" /> Active Career Track
        </>
      ) : isLoggedIn ? (
        "Switch to This Track (Keeps Progress)"
      ) : (
        "Sign In to Select Track"
      )}
    </button>
  );
}
