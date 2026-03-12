import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4">
      <div className="w-full">{children}</div>
    </div>
  );
}

