"use client"
import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { QualitiesCard } from "../profil/qualities-card"
import { ProgressBar } from "../progress-bar"
import { SectionHeader } from "../section-header"
import { qualites, pointsForts, langues, interets } from "@/data/portfolio-data"
import { ArrowBigRight } from "lucide-react"

export default function ProfilSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: "-100px" })

  const TopAnimation = {
    initial: { y: -50, opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: -60, opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  }

  const BottomAnimation = {
    initial: { y: 60, opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  }

  const RightAnimation = {
    initial: { x: 60, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <section
      ref={ref}
      id="profil-section"
      className="relative overflow-hidden bg-black px-10 py-20 lg:px-20"
    >
      <motion.div {...TopAnimation}>
        <SectionHeader number="01" label="PROFIL" title="À propos de moi" />
      </motion.div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        {/* Partie gauche */}
        <motion.div {...BottomAnimation}>
          <p className="max-w-170 leading-relaxed text-muted-foreground">
            Diplômé d&apos;une Licence Professionnelle en Informatique
            Développement d&apos;Applications (PIGIER Côte d&apos;Ivoire, 2020),
            je suis un développeur rigoureux, capable de fournir des critiques
            constructives et des recommandations éclairées pour aider les
            entreprises à atteindre leurs objectifs de conception
            d&apos;applications.
          </p>

          {/* Points forts */}
          <h3 className="mt-10 mb-6 font-display text-[0.9rem] tracking-[0.3em] text-primary">
            POINTS FORTS
          </h3>
          <ul className="space-y-3">
            {pointsForts.map((p, i) => (
              <li
                key={i}
                className="relative flex items-center gap-2 pl-5 text-[0.95rem] text-muted-foreground"
              >
                <ArrowBigRight className="text-primary" />
                {p}
              </li>
            ))}
          </ul>

          {/* Langues */}
          <h3 className="mt-10 mb-4 font-display text-[0.9rem] tracking-[0.3em] text-primary">
            LANGUES
          </h3>
          <div className="grid grid-cols-2 gap-5">
            {langues.map((l) => (
              <div
                key={l.nom}
                className="relative overflow-hidden rounded-md border border-primary/12 bg-primary/10 px-6 py-5"
              >
                <div className="text-[1.05rem] font-semibold">{l.nom}</div>
                <div className="mt-0.5 text-[0.8rem] text-muted-foreground/60">
                  {l.niveau}
                </div>
                <div
                  className="absolute bottom-0 left-0 h-0.75 bg-primary shadow-[0_0_10px_rgba(0,229,255,0.35)]"
                  style={{ width: `${l.pct}%` }}
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partie droite */}
        <motion.div {...RightAnimation}>
          <QualitiesCard className="p-9">
            <h3 className="mb-7 font-display text-[0.9rem] tracking-[0.3em] text-primary">
              QUALITÉS
            </h3>
            {qualites.map((q) => (
              <ProgressBar
                key={q.label}
                label={q.label}
                value={q.value}
                color="accent"
              />
            ))}
          </QualitiesCard>

          {/* Centres d'intérêt */}
          <div className="mt-9">
            <h3 className="mb-7 font-display text-[0.9rem] tracking-[0.3em] text-primary">
              CENTRES D&apos;INTÉRÊT
            </h3>
            <div className="flex flex-wrap gap-3">
              {interets.map((int) => {
                const Icon = int.icon
                return (
                  <span
                    key={int.label}
                    className="hover:border-cyber-cyan inline-flex items-center gap-2 rounded-full border border-primary/12 bg-primary/10 px-5 py-2 text-[0.85rem] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                    {int.label}
                  </span>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
