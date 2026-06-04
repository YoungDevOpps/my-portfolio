// components/portfolio/progress-bar.tsx
"use client"

import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"

type ColorVariant = "accent" | "green" | "yellow" | "purple" | "magenta"

const fillColors: Record<ColorVariant, string> = {
  accent:
    "bg-gradient-to-r from-primary to-[#00faaf59] shadow-[0_0_8px_rgba(0,229,255,0.35)]",
  green:
    "bg-gradient-to-r from-[#39ff14] to-[#28c40f] shadow-[0_0_8px_rgba(57,255,20,0.3)]",
  yellow:
    "bg-gradient-to-r from-[#ffd600] to-[#e6be00] shadow-[0_0_8px_rgba(255,214,0,0.3)]",
  purple:
    "bg-gradient-to-r from-[#b388ff] to-[#9060e8] shadow-[0_0_8px_rgba(179,136,255,0.3)]",
  magenta:
    "bg-gradient-to-r from-[#ff2d78] to-[#d91f60] shadow-[0_0_8px_rgba(255,45,120,0.3)]",
}

const valueColors: Record<ColorVariant, string> = {
  accent: "text-cyber-cyan",
  green: "text-[#39ff14]",
  yellow: "text-[#ffd600]",
  purple: "text-[#b388ff]",
  magenta: "text-[#ff2d78]",
}

interface ProgressBarProps {
  label: string
  value: number
  color?: ColorVariant
}

export function ProgressBar({
  label,
  value,
  color = "accent",
}: ProgressBarProps) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAnimated(true)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[0.95rem] text-foreground">{label}</span>
        <span className={cn("font-mono text-[0.8rem]", valueColors[color])}>
          {value}%
        </span>
      </div>
      <div className="mb-5 h-0.75 w-full overflow-hidden rounded-sm bg-white/6">
        <div
          className={cn(
            "h-full rounded-sm transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
            fillColors[color]
          )}
          style={{ width: animated ? `${value}%` : "0%" }}
        />
      </div>
    </div>
  )
}
