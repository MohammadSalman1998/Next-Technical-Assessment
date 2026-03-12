"use client";

import { useFormStatus } from "react-dom";
import { logout } from "@/app/(protected)/dashboard/actions";

type LogoutButtonProps = {
  variant?: "default" | "danger";
};

export default function LogoutButton({ variant = "default" }: LogoutButtonProps) {
  return (
    <form action={logout}>
      <LogoutButtonInner variant={variant} />
    </form>
  );
}

function LogoutButtonInner({ variant }: LogoutButtonProps) {
  const { pending } = useFormStatus();

  const baseClasses =
    "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition";

  const isDanger = variant === "danger";

  const layoutClasses = isDanger ? "w-full justify-center" : "";

  const variantClasses = isDanger
    ? "border border-danger bg-danger text-danger-foreground hover:bg-danger/90"
    : "border border-border bg-surface-muted text-text hover:bg-surface";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${baseClasses} ${layoutClasses} ${variantClasses} py-4`}
    >
      {pending ? (
        <span className="inline-flex h-3 w-3 animate-spin rounded-full border-[2px] border-current/70 border-t-transparent" />
      ) : (
        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-current/80" />
      )}
      <span>{pending ? "Signing out..." : "Sign out"}</span>
    </button>
  );
}
