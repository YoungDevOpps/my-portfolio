// components/portfolio/cyber-card.tsx
import { cn } from "@/lib/utils"

interface QualitiesCardProps {
  children: React.ReactNode
  className?: string
}

export function QualitiesCard({ children, className }: QualitiesCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-md border border-primary/12 bg-primary/10 p-8 backdrop-blur-xl",
        "transition-all duration-400",
        "hover:shadow-[0_0_30px_rgba(0, 250, 175, 0.34901960784313724)] hover:border-primary/40",
        className
      )}
    >
      {/* Coin accents */}
      <span className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-primary/50 transition-colors group-hover:border-primary" />
      <span className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-primary/50 transition-colors group-hover:border-primary" />
      {children}
    </div>
  )
}
