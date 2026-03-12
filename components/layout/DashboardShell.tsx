"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { User } from "@/lib/auth";
import LogoutButton from "@/components/layout/LogoutButton";
import ThemeToggle from "@/components/theme/ThemeToggle";

type Props = {
  user: User;
  children: ReactNode;
};

type SidebarDataItem = {
  label: string;
  active?: boolean;
};

const SIDEBAR_ITEMS: SidebarDataItem[] = [
  { label: "Overview", active: true },
  { label: "Analytics" },
  { label: "Billing" },
  { label: "Settings" },
];

export default function DashboardShell({ user, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full text-text bg-background">
      {/* Desktop sidebar */}
      <motion.aside
        className="relative hidden md:flex flex-col bg-surface-muted/80 border-r border-border backdrop-blur"
        animate={{ width: collapsed ? 80 : 260 }}
        initial={false}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-border">
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                key="brand"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold">
                  ND
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">
                    Next Auth Demo
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted text-text-muted hover:bg-surface transition"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <span className="text-xs">{collapsed ? ">>" : "<<"}</span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          {SIDEBAR_ITEMS.map((item) => (
            <SidebarItem
              key={item.label}
              label={item.label}
              active={item.active}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-border">
          <LogoutButton variant="danger" />
        </div>
      </motion.aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="flex-1 bg-black/40"
              aria-label="Close sidebar"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="relative flex w-72 flex-col bg-surface-muted border-l border-border"
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex items-center justify-between px-4 py-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold">
                    ND
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">
                      Next Auth Demo
                    </p>
                    <p className="text-xs text-text-muted">Menu</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted text-text-muted hover:bg-surface transition"
                  aria-label="Close sidebar"
                >
                  x
                </button>
              </div>

              <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
                {SIDEBAR_ITEMS.map((item) => (
                  <SidebarItem
                    key={item.label}
                    label={item.label}
                    active={item.active}
                  />
                ))}
              </nav>

              <div className="px-4 py-4 border-t border-border">
                <LogoutButton variant="danger" />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        className="flex-1 flex flex-col bg-background"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
      >
        <header className="flex items-center justify-between px-4 py-4 border-b border-border bg-background/80 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-muted text-text hover:bg-surface md:hidden transition"
              aria-label="Open sidebar"
              onClick={() => setMobileOpen(true)}
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M3 12h18" />
                <path d="M3 18h18" />
              </svg>
            </button>
            <div>
              <p className="text-sm font-semibold">Dashboard</p>
              <p className="text-xs text-text-muted">
                Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        <div className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <div className="grid gap-4 md:grid-cols-3">
            {["Balance", "Revenue", "Active users"].map((title, index) => (
              <motion.div
                key={title}
                className="rounded-2xl border border-border bg-surface p-4 shadow-lg shadow-black/5"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <p className="text-xs font-medium text-text-muted mb-1">
                  {title}
                </p>
                <p className="text-xl font-semibold">
                  {index === 0 && "$24,820.12"}
                  {index === 1 && "$4,532.89"}
                  {index === 2 && "1,284"}
                </p>
                <p className="mt-2 text-xs text-accent">
                  +{(index + 1) * 3}.2% vs last month
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6">{children}</div>
        </div>
      </motion.main>
    </div>
  );
}

type SidebarItemProps = {
  label: string;
  active?: boolean;
  collapsed?: boolean;
};

function SidebarItem({ label, active, collapsed }: SidebarItemProps) {
  return (
    <button
      type="button"
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-text-muted transition ${
        active
          ? "bg-primary text-white font-medium"
          : "hover:bg-surface hover:text-text"
      }`}
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-surface-muted text-[10px]">
        *
      </span>
      {!collapsed && <span className="text-xs">{label}</span>}
    </button>
  );
}
