import * as React from "react";

import { cn } from "@/lib/utils";

/** Toggle button used to pick a screen or a rep inside a project's stage. */
export function Chip({
  pressed,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "rounded-md border px-3 py-2 font-mono text-xs transition-colors duration-150",
        pressed
          ? "border-accent/50 bg-accent/10 text-accent"
          : "border-border/70 bg-card/50 text-muted-foreground hover:border-accent/40 hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
