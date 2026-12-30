"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = (document.documentElement.getAttribute("data-theme") as "dark" | "light") || "dark";
    setTheme(saved);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("devpath-theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "Light Study Mode" : "DevPath Dark Navy Mode"}`}
      className="flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer"
      style={{
        backgroundColor: theme === "dark" ? "#111b33" : "#ffffff",
        borderColor: theme === "dark" ? "#253454" : "#cbd5e1",
        color: theme === "dark" ? "#e2e8f0" : "#334155",
      }}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
