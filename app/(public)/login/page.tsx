"use client";

import { motion } from "framer-motion";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 items-stretch md:h-screen md:grid-cols-2">
      <motion.section
        className="relative hidden h-full overflow-hidden left-0 bg-gradient-to-br from-primary via-secondary to-background p-10 text-primary-foreground md:flex md:flex-col md:justify-between"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/80">
            Next.js - Tailwind - SSR
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
            Secure dashboard
            <br />
            with cookie-based auth.
          </h1>
          <p className="mt-4 max-w-md text-sm text-primary-foreground/90">
            Built with Server Components, Server Actions, protected routes, and
            responsive design. Login to explore the protected area.
          </p>
        </div>
        <div className="mt-8 grid gap-3 text-xs text-primary-foreground/90">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground/80 text-[11px] font-semibold text-primary">
              1
            </span>
            <span>Cookie-based authentication with HttpOnly cookies</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground/80 text-[11px] font-semibold text-primary">
              2
            </span>
            <span>SSR-protected dashboard routes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-foreground/80 text-[11px] font-semibold text-primary">
              3
            </span>
            <span>Framer Motion animations and dark mode</span>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-10 bottom-[-120px] h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 top-[-80px] h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
      </motion.section>

      <motion.section
        className="flex h-full items-center justify-center bg-background p-6 md:p-12"
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: "easeOut", delay: 0.05 }}
      >
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-xl shadow-black/5 backdrop-blur">
          <div className="space-y-2 mb-6 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-text-muted">
              Sign in to access your dashboard.
            </p>
          </div>
          <LoginForm />
        </div>
      </motion.section>
    </div>
  );
}
