import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  primary: "bg-primary text-primary-foreground shadow-lift",
  sun: "bg-sun text-sun-foreground",
  ink: "bg-ink text-ink-foreground",
  outline: "border border-foreground/20 text-foreground hover:border-foreground/50",
  outlineOnInk:
    "border border-ink-foreground/25 text-ink-foreground hover:border-ink-foreground/60",
} as const;

export function Eyebrow({ children, onInk = false }: { children: ReactNode; onInk?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]",
        onInk ? "text-sun" : "text-primary",
      )}
    >
      <span className="h-px w-8 bg-current" aria-hidden />
      {children}
    </p>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "reveal mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-normal">{children}</em>;
}
