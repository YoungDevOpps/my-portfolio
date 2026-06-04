interface NavLink {
  href: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { href: "#hero-section", label: "Accueil" },
  { href: "#profil-section", label: "Profil" },
  { href: "#experience-section", label: "Expériences" },
  { href: "#competences-section", label: "Compétences" },
  { href: "#formations-section", label: "Formations" },
  { href: "#contact-section", label: "Contact" },
]

interface CtaNav {
  href: string
  label: string
}

export const CTA_NAV: CtaNav = {
  href: "/contact",
  label: "Contact",
}
