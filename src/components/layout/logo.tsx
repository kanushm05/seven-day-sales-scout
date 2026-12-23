import { cn } from "@/lib/utils";

export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-9 place-items-center rounded-xl",
          inverse ? "bg-hero-foreground/10 text-signal" : "bg-primary text-signal",
        )}
      >
        <svg viewBox="0 0 32 32" className="size-5" fill="none" aria-hidden="true">
          <path
            d="M5 23 11 16l6 4 10-12M21 8h6v6"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-[15px] font-extrabold tracking-tight",
            inverse ? "text-hero-foreground" : "text-primary",
          )}
        >
          SalesForecast
        </span>
        <span
          className={cn(
            "mt-1 block text-[9px] font-bold tracking-[0.18em] uppercase",
            inverse ? "text-hero-muted" : "text-muted-foreground",
          )}
        >
          LSTM Retail Analytics
        </span>
      </span>
    </span>
  );
}
