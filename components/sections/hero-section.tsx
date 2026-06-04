"use client"

import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import CodeBlock from "../code-block"
import { useRef } from "react"

/**
 * Section Hero de la page d'accueil.
 * Présente le pitch principal de l'entreprise (titre + CTA + stats) à gauche
 * et une composition de cartes en verre (glassmorphism) à droite. Un léger
 * effet parallaxe est appliqué au scroll via la variable CSS `--parallax-y`.
 */
export default function HeroSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: "-100px" })

  const leftAnimation = {
    initial: { x: 60, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 },
    transition: { duration: 0.6 },
  }

  const rightAnimation = {
    initial: { x: 60, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 },
    transition: { duration: 0.8 },
  }

  // Met à jour la variable CSS --parallax-y proportionnellement au scrollY pour l'effet parallaxe
  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-[url('/hero-bg.png')] bg-cover bg-center py-24 pt-48"
      id="hero-section"
    >
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            {...leftAnimation}
            className="flex flex-col items-center gap-10 lg:items-start"
          >
            <div className="flex flex-col gap-4 text-center lg:text-left">
              <div className="flex items-center justify-center gap-6 lg:justify-start">
                <Badge
                  variant="outline"
                  className="inline-flex h-9 gap-2 rounded-full border border-[rgba(0,204,170,.30)] bg-[rgba(0,204,170,.15)] px-4 py-1.5 font-title-1 text-[13px] font-bold tracking-[1px] text-primary uppercase"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary"
                  />
                  Développeur Fullstack
                </Badge>
              </div>
              <div className="mb-6 font-title-1 text-[clamp(2.4rem,5vw,3.5rem)] leading-[1.1] font-extrabold text-white">
                <span className="">TANGARA</span>
                <br />
                <span className="text-primary">YVES IBRAHIM</span>
                <br />
                <span className="text-outline-gold">CHANSLORD</span>
              </div>
              <p className="mb-10 max-w-125 text-[17px] leading-[1.7] font-light text-white/70">
                Spécialisé dans la création de solutions web innovantes et
                performantes. Transformer vos idées en applications modernes et
                adaptées à vos besoins est ma mission principale.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/realisations"
                className="btn-primary hover:bg-dmc-blue-light inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_var(--color-dmc-blue-dark)] transition-all duration-300 hover:-translate-y-0.5"
              >
                Me contacter
                <span aria-hidden>↗</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border-2 border-white/35 px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Voir mon parcours
                <span aria-hidden>↗</span>
              </Link>
            </div>
          </motion.div>
          <motion.div
            {...rightAnimation}
            className="self-center justify-self-center"
          >
            <div className="h-full w-full">
              {/* <Image
                src="/code.png"
                alt="Banner"
                width={584}
                height={582}
                className="h-full w-full"
              /> */}
              <CodeBlock />
            </div>
          </motion.div>
        </div>
      </div>
      {/* Overlay pour lisibilité */}
    </section>
  )
}
