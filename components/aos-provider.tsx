"use client"

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

export const AosProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    AOS.init({
      // Tu peux personnaliser les options globales ici :
      duration: 800, // Durée de l'animation en ms
      once: false, // Est-ce que l'animation se répète à chaque scroll ?
    })
  }, [])

  return <>{children}</>
}
