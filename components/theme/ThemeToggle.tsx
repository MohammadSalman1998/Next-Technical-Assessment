"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setTheme } from "@/app/actions/theme";

export default function ThemeToggle() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const hasDarkClass = document.documentElement.classList.contains("dark");
    setCurrentTheme(hasDarkClass ? "dark" : "light");
  }, []);

  return (
    <form
      action={(formData) => {
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        // Optimistically update the DOM class for instant visual feedback
        if (nextTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        setCurrentTheme(nextTheme);

        startTransition(async () => {
          await setTheme(formData);
          router.refresh();
        });
      }}
    >
      <input
        type="hidden"
        name="theme"
        value={currentTheme === "dark" ? "light" : "dark"}
      />
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-text shadow-sm hover:bg-surface disabled:opacity-60 disabled:cursor-not-allowed transition"
        aria-label="Toggle theme"
      >
        <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
        <span>
          {isPending
            ? "..."
            : currentTheme === "dark"
              ? "Dark mode"
              : "Light mode"}
        </span>
      </button>
    </form>
  );
}
