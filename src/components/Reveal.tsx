"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Virelune scroll-triggered reveal wrapper.
 * Matches extracted `appearEffect`: threshold 0.12, replay false,
 * easing cubic-bezier(0.22, 1, 0.36, 1), duration 0.9s.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={cn("v-reveal", visible && "is-visible", className)}
    >
      {children}
    </div>
  );
}
