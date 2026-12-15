import * as React from "react";
import { cn } from "@/lib/utils";
import type { LeadStage, ScoreTier } from "@/types/database";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E3E2DC] bg-white shadow-[0_1px_2px_rgba(17,17,17,0.03)] transition-colors",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-b border-[#E3E2DC]/80 px-5 py-4",
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-sm font-semibold tracking-[-0.015em] text-[#111111]", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...props} />;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "accent";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-[#111111] text-white hover:bg-[#2a2a28] shadow-xs",
    accent:
      "bg-[#D8F05E] text-[#111111] hover:bg-[#EFF29B] shadow-xs",
    secondary:
      "bg-[#5C5C57] text-white hover:bg-[#111111] shadow-xs",
    outline:
      "border border-[#E3E2DC] bg-white text-[#111111] hover:border-[#111111]/40 hover:bg-[#F7F6F2]",
    ghost:
      "text-[#5C5C57] hover:bg-[#F7F6F2] hover:text-[#111111]",
    danger:
      "bg-red-600 text-white hover:bg-red-700 shadow-xs",
  };
  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "h-8 px-3.5 text-xs",
    md: "h-9 px-4 text-xs font-semibold tracking-[0.01em]",
    lg: "h-11 px-6 text-xs font-semibold tracking-[0.02em] uppercase",
  };
  return (
    <button
      className={cn(
        "v-link-hover inline-flex items-center justify-center gap-2 rounded-full font-medium disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
        className
      )}
      {...props}
    />
  );
}

export function TierBadge({ tier, score }: { tier: ScoreTier; score?: number }) {
  const styles: Record<ScoreTier, string> = {
    Hot: "bg-[#111111] text-[#D8F05E] ring-1 ring-inset ring-[#111111]",
    Warm: "bg-[#EFF29B] text-[#111111] ring-1 ring-inset ring-[#E3E2DC]",
    Cold: "bg-[#F7F6F2] text-[#5C5C57] ring-1 ring-inset ring-[#E3E2DC]",
  };
  return (
    <Badge className={styles[tier]}>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tier === "Hot" ? "bg-[#D8F05E]" : tier === "Warm" ? "bg-[#111111]" : "bg-[#A6A6A1]"
        )}
      />
      {tier}
      {score !== undefined ? ` · ${score}` : ""}
    </Badge>
  );
}

export function StageBadge({ stage }: { stage: LeadStage }) {
  const styles: Record<LeadStage, string> = {
    New: "bg-[#F7F6F2] text-[#111111] ring-1 ring-inset ring-[#E3E2DC]",
    Qualified: "bg-[#C8F0BE]/60 text-[#111111] ring-1 ring-inset ring-[#C8F0BE]",
    Visit: "bg-[#EFF29B]/70 text-[#111111] ring-1 ring-inset ring-[#E3E2DC]",
    Booked: "bg-[#111111] text-white ring-1 ring-inset ring-[#111111]",
  };
  return <Badge className={styles[stage]}>{stage}</Badge>;
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-xl border border-[#E3E2DC] bg-white px-3.5 text-sm text-[#111111] placeholder:text-[#A6A6A1] focus:border-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D8F05E]/50 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl border border-[#E3E2DC] bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#A6A6A1] focus:border-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D8F05E]/50 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-xl border border-[#E3E2DC] bg-white px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none focus:ring-2 focus:ring-[#D8F05E]/50 disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E3E2DC] bg-[#F7F6F2]/60 px-6 py-10 text-center">
      {icon && <div className="mb-3 text-[#A6A6A1]">{icon}</div>}
      <p className="text-sm font-semibold text-[#111111]">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-[#5C5C57]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
