"use server";

import { cookies } from "next/headers";
import { THEME_COOKIE_NAME } from "@/lib/cookies";

export async function setTheme(formData: FormData) {
  const nextTheme = String(formData.get("theme") ?? "");
  const theme = nextTheme === "light" ? "light" : "dark";

  const cookieStore = await cookies();
  cookieStore.set(THEME_COOKIE_NAME, theme, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

