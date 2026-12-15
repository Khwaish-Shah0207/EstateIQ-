"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarClock,
  KanbanSquare,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Send,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { FloatingAssistant } from "./FloatingAssistant";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Lead Status", icon: KanbanSquare },
  { href: "/visits", label: "Site Visits", icon: CalendarClock },
  { href: "/follow-ups", label: "Follow-up Drafts", icon: Send },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/qualify", label: "AI Qualification", icon: Sparkles },
];

export function AppShell({
  userEmail,
  userName,
  children,
}: {
  userEmail?: string;
  userName?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [signingOut, setSigningOut] = React.useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-[#E3E2DC] px-5">
        <Link href="/" className="flex items-center gap-2.5 text-[#111111]">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D8F05E] ring-1 ring-[#111111]" />
          <div>
            <span className="block text-sm font-bold tracking-[-0.03em] text-[#111111]">
              EstateIQ
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.08em] text-[#A6A6A1]">
              CRM Workspace
            </span>
          </div>
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="v-label mb-3 px-3 text-[#A6A6A1]">Operations</p>
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "v-link-hover flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium",
                active
                  ? "bg-[#111111] text-white"
                  : "text-[#5C5C57] hover:bg-[#F7F6F2] hover:text-[#111111]"
              )}
            >
              <Icon className={cn("h-4 w-4", active ? "text-[#D8F05E]" : "text-[#A6A6A1]")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="border-t border-[#E3E2DC] p-3">
        <div className="mb-2 flex items-center gap-2.5 rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] px-3 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-semibold text-[#D8F05E]">
            {(userName || userEmail || "A").slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[#111111]">
              {userName || "Sales Agent"}
            </p>
            <p className="truncate text-[11px] text-[#5C5C57]">{userEmail || "Agent account"}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          disabled={signingOut}
          className="v-link-hover flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#5C5C57] hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="h-3.5 w-3.5" />
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F6F2] text-[#111111]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E3E2DC] bg-white lg:fixed lg:inset-y-0 lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#111111]/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex w-64 max-w-[80vw] flex-col bg-white shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-[#A6A6A1] hover:bg-[#F7F6F2] hover:text-[#111111]"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E3E2DC] bg-white/95 px-4 backdrop-blur lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[#111111] hover:bg-[#F7F6F2]"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-bold tracking-[-0.02em] text-[#111111]">EstateIQ</span>
          <Link
            href="/leads"
            className="rounded-full bg-[#111111] px-3 py-1 text-xs font-medium text-white"
          >
            Leads
          </Link>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Floating Internal CRM Copilot (authenticated CRM pages only) */}
      <FloatingAssistant />
    </div>
  );
}
