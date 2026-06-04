// components/portfolio/section-header.tsx
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  number: string
  label: string
  title: string
  className?: string
}

export function SectionHeader({
  number,
  label,
  title,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", className)}>
      <div className="mb-2 flex items-center gap-4">
        <span className="font-title-2 text-[2.8rem] font-black text-primary drop-shadow-[0_0_20px_rgba(0,229,255,0.35)]">
          {number}
        </span>
        <span className="h-0.5 w-10 bg-primary shadow-[0_0_8px_var(--color-primary)]" />
        <span className="font-display text-[0.9rem] tracking-[0.35em] text-primary">
          {label}
        </span>
      </div>
      <h2 className="font-display text-[clamp(1.8rem,4.5vw,3rem)] font-black tracking-wider text-foreground uppercase">
        {title}
      </h2>
    </div>
  )
}
