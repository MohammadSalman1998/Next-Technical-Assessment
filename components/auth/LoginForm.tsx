"use client";

import { useActionState, useState } from "react";
import { login } from "@/app/(public)/login/actions";

type LoginFormState = {
  error?: string;
};

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState<
    LoginFormState,
    FormData
  >(login, { error: undefined });
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="space-y-4" action={formAction}>
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-text"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none ring-0 focus:border-primary focus:ring-2 focus:ring-ring/40 transition"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-text"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            minLength={6}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 pr-10 text-sm text-text outline-none ring-0 focus:border-primary focus:ring-2 focus:ring-ring/40 transition"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-2 my-auto inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-surface-muted hover:text-text transition"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {showPassword ? (
                <>
                  <path d="M3 3l18 18" />
                  <path d="M10.58 10.58A2 2 0 0113.42 13.42" />
                  <path d="M9.88 4.24A9.12 9.12 0 0121 12a9.37 9.37 0 01-1.64 2.88" />
                  <path d="M6.18 6.18A9.37 9.37 0 003 12a9.12 9.12 0 007.12 4.76" />
                </>
              ) : (
                <>
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {state?.error && (
        <p className="text-sm text-danger bg-danger/10 border border-danger/30 rounded-lg px-3 py-2">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>

      <p className="text-xs text-text-muted mt-2 text-center">
        Demo credentials: <span className="font-mono">mhd.salman@example.com</span> /{" "}
        <span className="font-mono">password123</span>
      </p>
    </form>
  );
}
