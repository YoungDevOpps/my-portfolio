// hooks/use-active-section.ts
"use client"

import { useState, useEffect } from "react"

const SECTION_IDS = [
  "hero-section",
  "profil-section",
  "experience-section",
  "competences-section",
  "formation-section",
  "contact-section",
]

export function useActiveSection() {
  const [activeId, setActiveId] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Prend la section la plus visible
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(`#${visible[0].target.id}`)
        }
      },
      { threshold: 0.3 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return activeId
}
