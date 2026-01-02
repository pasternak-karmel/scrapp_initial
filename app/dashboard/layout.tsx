"use client";
import { SessionProvider } from "next-auth/react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900">{children}</div>
    </SessionProvider>
  );
}
