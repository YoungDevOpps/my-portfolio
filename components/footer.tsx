"use client"
import { motion, useInView } from "motion/react"
import { useRef } from "react"

/**
 * Pied de page commun à toutes les pages publiques.
 * Affiche le logo, les certifications, la navigation, les pages corporate
 * et les coordonnées de l'entreprise. Le copyright est mis à jour automatiquement.
 */
export function Footer() {
  // Année dynamique pour le copyright
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const currentYear = new Date().getFullYear()

  return (
    <footer ref={ref} className="relative bg-black py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.085]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-5" />
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row"
      >
        <span className="font-display text-sm font-bold tracking-widest">
          <span className="text-primary">T</span>
          <span>angara</span>
          <span className="text-primary">.</span>
        </span>

        <span className="text-center text-xs text-muted-foreground/50">
          © {currentYear} — Tangara Yves Ibrahim Chanslord. Tous droits
          réservés.
        </span>

        <span className="font-display text-[0.6rem] tracking-[0.2em] text-muted-foreground/50">
          INFORMATICIEN DÉVELOPPEUR · ABIDJAN
        </span>
      </motion.div>
    </footer>
  )
}
