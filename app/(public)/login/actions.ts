"use server";

import { redirect } from "next/navigation";
import { authenticateUser, createSession } from "@/lib/auth";

export async function login(
  _prevState: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = await authenticateUser(email, password);

  if (!result.ok) {
    return { error: result.error };
  }

  await createSession(result.user);

  redirect("/dashboard");
}

