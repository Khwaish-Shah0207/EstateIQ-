"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const PUBLIC_NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
  { href: "/chat", label: "AI Chat" },
];

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#111111]">
      {/* Virelune Minimal Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3E2DC] bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="v-link-hover flex items-center gap-2.5 text-[#111111] hover:text-[#5C5C57]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D8F05E] ring-1 ring-[#111111]" />
            <span className="text-base font-bold tracking-[-0.03em]">EstateIQ</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 md:flex">
            {PUBLIC_NAV.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "v-link-hover v-underline text-[13px] font-medium",
                    active ? "text-[#111111]" : "text-[#5C5C57] hover:text-[#111111]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="v-link-hover v-button-text hidden items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2.5 text-white hover:bg-[#D8F05E] hover:text-[#111111] md:inline-flex"
            >
              Login
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg border border-[#E3E2DC] bg-white p-2 text-[#111111] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E3E2DC] bg-[#F7F6F2] px-5 py-4 md:hidden">
            <div className="flex flex-col space-y-2.5">
              {PUBLIC_NAV.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium",
                      active ? "bg-white text-[#111111]" : "text-[#5C5C57]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="v-button-text mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111111] px-4 py-3 text-white"
              >
                Agent Login
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Virelune Editorial Footer */}
      <footer className="border-t border-[#E3E2DC] bg-[#111111] text-[#F7F6F2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-3 w-3 rounded-full bg-[#D8F05E]" />
                <span className="text-xl font-bold tracking-[-0.03em]">EstateIQ</span>
              </div>
              <p className="v-body mt-4 max-w-sm text-[#8C8C87]">
                AI-assisted real estate sales &amp; lead intelligence platform designed to turn
                every property inquiry into a structured, human-guided conversation.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="v-label mb-4 text-[#8C8C87]">Explore</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/work" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      Capabilities
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="v-label mb-4 text-[#8C8C87]">Buyers</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/chat" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      AI Property Chat
                    </Link>
                  </li>
                  <li>
                    <Link href="/capture" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      Inquiry Form
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="v-label mb-4 text-[#8C8C87]">CRM Portal</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/login" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      Agent Login
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard" className="v-link-hover text-[#F7F6F2] hover:text-[#D8F05E]">
                      CRM Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C8C87] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} EstateIQ. Editorial Real Estate Intelligence.</p>
            <p className="v-number text-xs">BENGALURU · HYDERABAD</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
