import { cn } from "@/lib/utils"

type BrandMarkProps = {
  className?: string
  /** Show the Hebrew sub-lockup next to the wordmark */
  withTagline?: boolean
  /** Render the accent dot after the wordmark */
  dot?: boolean
}

/**
 * Single source of truth for the brand name.
 * Wherever the place is named, it renders in the identical logo style.
 */
export function BrandMark({ className, withTagline = false, dot = true }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-baseline gap-2 font-mono uppercase", className)}>
      <span className="font-700 tracking-[0.2em] text-foreground">
        CRUSH
        {dot && <span className="text-accent">.</span>}
      </span>
      {withTagline && (
        <span className="text-[0.55em] font-300 tracking-[0.15em] text-muted-foreground">
          קראש&apos; בורגר
        </span>
      )}
    </span>
  )
}
