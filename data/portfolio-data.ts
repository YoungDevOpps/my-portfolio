// data/portfolio-data.ts
import {
  BasketballIcon,
  InvestIcon,
  TicIcon,
} from "@/components/icons/interet-icons"
import { ComponentType } from "react"
export const qualites = [
  { label: "Rigueur", value: 90 },
  { label: "Curiosité", value: 85 },
  { label: "Esprit critique", value: 82 },
  { label: "Intégrité", value: 95 },
  { label: "Ponctualité", value: 92 },
  { label: "Adaptabilité", value: 89 },
]

export const pointsForts = [
  "Analyser une plateforme existante et proposer des améliorations concrètes.",
  "S'adapter rapidement à de nouveaux environnements de développement.",
  "Évaluer les limites fonctionnelles d'un système et anticiper les risques.",
]

export const langues = [
  { nom: "Français", niveau: "Courant", pct: 90 },
  { nom: "Anglais", niveau: "Intermédiaire", pct: 55 },
]

export type Interet = {
  icon: ComponentType<{ className?: string }>
  label: string
}

export const interets: Interet[] = [
  { icon: BasketballIcon, label: "Basketball" },
  { icon: InvestIcon, label: "Investissement" },
  { icon: TicIcon, label: "TIC" },
]

export type Experience = {
  poste: string
  entreprise: string
  debut: string
  fin: string
  active: boolean
  duree?: string
  taches: string[]
}

export const experiences: Experience[] = [
  {
    poste: "Responsable Informatique",
    entreprise: "DM COMPANY",
    debut: "Jan. 2023",
    fin: "Présent",
    active: true,
    taches: [
      "Administration et maintenance des systèmes informatiques",
      "Assistance du personnel sur les logiciels bureautiques et Windows",
      "Développement et maintenance de sites web et applications métiers",
      "Administration du réseau local (LAN/WAN)",
    ],
  },
  {
    poste: "Assistant Informatique",
    entreprise: "DM COMPANY",
    debut: "Mai 2022",
    fin: "Jan. 2023",
    active: false,
    duree: "8 MOIS",
    taches: [
      "Administration système et support technique",
      "Assistance utilisateur sur les outils bureautiques",
      "Développement et maintenance web pour l'entreprise et ses clients",
      "Administration réseau",
    ],
  },
]

export type SkillCategory = {
  titre: string
  color: "cyan" | "green" | "yellow" | "purple" | "magenta"
  icon: string
  skills: { label: string; value: number }[]
}

export const competences: SkillCategory[] = [
  {
    titre: "LANGAGES",
    color: "cyan",
    icon: "⌨",
    skills: [
      { label: "HTML", value: 92 },
      { label: "CSS", value: 88 },
      { label: "JavaScript", value: 82 },
      { label: "PHP", value: 78 },
      { label: "WLangage", value: 70 },
    ],
  },
  {
    titre: "FRAMEWORKS & LIBS",
    color: "green",
    icon: "⚙",
    skills: [
      { label: "Bootstrap", value: 88 },
      { label: "MD Bootstrap", value: 82 },
      { label: "jQuery", value: 80 },
    ],
  },
  {
    titre: "BASES DE DONNÉES",
    color: "yellow",
    icon: "🗄",
    skills: [
      { label: "MySQL", value: 85 },
      { label: "SQL Server", value: 75 },
      { label: "HFSQL", value: 72 },
    ],
  },
  {
    titre: "LOGICIELS & OUTILS",
    color: "purple",
    icon: "🔧",
    skills: [
      { label: "WinDev", value: 75 },
      { label: "WinDev Mobile", value: 68 },
      { label: "Word", value: 90 },
      { label: "Excel", value: 85 },
    ],
  },
  {
    titre: "CMS",
    color: "cyan",
    icon: "🌐",
    skills: [
      { label: "WordPress", value: 85 },
      { label: "E-monsite", value: 78 },
    ],
  },
  {
    titre: "SYSTÈMES & RÉSEAUX",
    color: "magenta",
    icon: "🖥",
    skills: [
      { label: "Administration Sys.", value: 80 },
      { label: "Admin. Réseau", value: 75 },
      { label: "Windows", value: 88 },
      { label: "Support Technique", value: 90 },
    ],
  },
]

export const formations = [
  {
    annee: "2018",
    titre: "3ème année — Licence Pro.",
    spec: "Développeur d'Applications",
    ecole: "PIGIER Côte d'Ivoire",
  },
  {
    annee: "2017",
    titre: "2ème année — Licence Pro.",
    spec: "Développeur d'Applications",
    ecole: "PIGIER Côte d'Ivoire",
  },
  {
    annee: "2016",
    titre: "1ère année — Licence Pro.",
    spec: "Développeur d'Applications",
    ecole: "PIGIER Côte d'Ivoire",
  },
]

export const contacts = [
  {
    type: "email",
    label: "EMAIL",
    value: "tangaraayves@mail.com",
    href: "mailto:tangaraayves@mail.com",
    iconColor: "cyan" as const,
  },
  {
    type: "phone",
    label: "TÉLÉPHONE",
    value: "07 786 308 89",
    href: "tel:+2250778630889",
    iconColor: "yellow" as const,
  },
  {
    type: "phone2",
    label: "TÉLÉPHONE 2",
    value: "07 138 854 21",
    href: "tel:+2250713885421",
    iconColor: "yellow" as const,
  },
  {
    type: "location",
    label: "LOCALISATION",
    value: "Adjamé Williamsville, Abidjan, Côte d'Ivoire",
    iconColor: "magenta" as const,
  },
]
