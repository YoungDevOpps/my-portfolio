"use client"
// components/portfolio/experiences-section.tsx
import { SectionHeader } from "../section-header"
import { QualitiesCard } from "../profil/qualities-card"
import { experiences } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, ClockFading } from "lucide-react"

export function ExperiencesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: "-100px" })

  const leftAnimation = {
    initial: { x: 60, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <section
      ref={ref}
      id="experience-section"
      className="relative z-1 overflow-hidden bg-black px-10 py-24 lg:px-20"
    >
      <motion.div {...leftAnimation}>
        <SectionHeader number="02" label="PARCOURS" title="Expériences" />
      </motion.div>

      {/* Timeline */}
      <div className="relative pl-10">
        {/* Vertical line */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={
            inView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }
          }
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-0 bottom-0 left-2 w-0.5 origin-top bg-linear-to-b from-primary to-transparent"
        />

        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ x: 60, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : { x: 60, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
            className="relative mb-12"
          >
            {/* Dot */}
            <div
              className={cn(
                "absolute top-6 -left-10 z-2 h-4.5 w-4.5 rounded-full border-2 border-primary",
                exp.active
                  ? "bg-primary shadow-[0_0_14px_rgba(0,229,255,0.35)]"
                  : "bg-[#00faaf35]"
              )}
            >
              {exp.active && (
                <span className="absolute -inset-1 animate-ping rounded-full border-2 border-primary/25" />
              )}
            </div>

            <QualitiesCard className="px-9 py-8">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="mb-2 flex items-center gap-2 text-[1.15rem] font-bold">
                    <span className="text-primary">
                      <ClockFading className="h-5 w-5" />
                    </span>
                    {exp.poste}
                  </h3>
                  <p className="font-display text-[0.65rem] tracking-[0.2em] text-muted-foreground/50">
                    {exp.entreprise}
                  </p>
                </div>
                {exp.active ? (
                  <span className="rounded-full border border-primary bg-primary/8 px-4 py-1.5 font-display text-[0.6rem] tracking-[0.15em] text-primary shadow-[0_0_12px_rgba(0,229,255,0.15)]">
                    EN POSTE
                  </span>
                ) : (
                  <span className="rounded-full border border-muted-foreground/40 px-4 py-1.5 font-display text-[0.6rem] tracking-[0.15em] text-muted-foreground/50">
                    {exp.duree}
                  </span>
                )}
              </div>

              <p className="mb-5 flex items-center gap-2 text-[0.8rem] text-muted-foreground/50">
                <Calendar className="h-4 w-4" /> {exp.debut} — {exp.fin}
              </p>

              <ul className="space-y-2.5">
                {exp.taches.map((t, j) => (
                  <li
                    key={j}
                    className="relative pl-4.5 text-[0.9rem] text-muted-foreground"
                  >
                    <span className="absolute top-2.5 left-0 h-1.25 w-1.25 rounded-full bg-primary shadow-[0_0_6px_rgba(0,229,255,0.34901960784313724)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </QualitiesCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
