import { FlaskConical } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SampleBadge({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide uppercase",
        inverse
          ? "border-hero-foreground/20 bg-hero-foreground/10 text-hero-foreground"
          : "border-warning-foreground/15 bg-warning text-warning-foreground",
      )}
    >
      <FlaskConical className="size-3.5" aria-hidden="true" />
      Sample data
    </span>
  );
}

export function SampleNotice({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-warning-foreground/15 bg-warning px-4 py-3 text-sm leading-6 text-warning-foreground",
        className,
      )}
      role="note"
    >
      <FlaskConical className="mt-1 size-4 shrink-0" aria-hidden="true" />
      <p>
        <strong className="font-bold">Demonstration only:</strong>{" "}
        {children ??
          "All values on this page are realistic sample data for visual demonstration, not outputs from a trained model."}
      </p>
    </div>
  );
}
