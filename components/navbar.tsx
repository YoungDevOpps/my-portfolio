"use client"

import { useState, useEffect, useCallback } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { NAV_LINKS } from "@/lib/constants"
import Navlink from "./nav-link"

/**
 * Barre de navigation principale du site public.
 * - Position fixe et transparente au-dessus du Hero ; passe en blanc opaque au scroll (> 60px).
 * - Gère la commutation de langue FR/EN (next-intl) et un menu burger plein écran sur mobile.
 * - Le logo s'adapte à l'état (variante blanche sur fond sombre, bleue au scroll).
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const [activeHash, setActiveHash] = useState("")

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleScroll = () => {
    setSticky(window.scrollY >= 80)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)

    const handleHashChange = () => {
      setActiveHash(window.location.hash)
    }

    window.addEventListener("hashchange", handleHashChange)
    handleHashChange() // Set initial hash

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [])

  console.log({ activeHash })

  // Active l'état "scrolled" dès que la page dépasse 60px de scroll vertical
  useEffect(() => {
    function checkScrolled() {
      setScrolled(window.scrollY > 60)
    }

    checkScrolled()

    window.addEventListener("scroll", checkScrolled, { passive: true })
    return () => window.removeEventListener("scroll", checkScrolled)
  }, [])

  // Styles dynamiques calculés à chaque rendu en fonction de l'état "scrolled"
  const navPadding = scrolled ? "10px 0" : "18px 0"

  return (
    <>
      <header
        className={`fixed top-0 z-40 w-full pb-5 transition-all duration-300 ${
          sticky ? "bg-black pt-5 shadow-lg" : "pt-7 shadow-none"
        }`}
        aria-label="Navigation principale"
      >
        <div className="flex justify-between gap-5 px-10 lg:px-20">
          <div onClick={() => setActiveHash("")} className="cursor-pointer">
            <Link
              href="/"
              aria-label="Tangara - Dev | Retour en haut"
              className="flex shrink-0 items-center text-2xl font-bold"
            >
              <span className="text-primary">T</span>
              <span>angara</span>
              <span className="text-primary">.</span>
            </Link>
          </div>
          <div className="hidden grow items-center justify-end gap-8 lg:flex">
            {NAV_LINKS.map((link, index) => {
              return (
                <Navlink
                  key={index}
                  item={link}
                  activeHash={activeHash}
                  setActiveHash={setActiveHash}
                />
              )
            })}
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-md p-2 lg:hidden"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              style={{
                background: "transparent",
                cursor: "pointer",
                color: scrolled ? "var(--color-dmc-gray-800)" : "#fff",
              }}
            >
              {menuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay sombre + drawer latéral droit utilisés en deçà du breakpoint xl */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 49,
            background: "rgba(0,0,0,.5)",
          }}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 flex w-70 flex-col gap-6 bg-black ${
          menuOpen ? "translate-x-0 shadow-md" : "translate-x-full shadow-none"
        } overflow-y-auto px-6 pt-20 pb-8 transition-transform duration-300 ease-in-out`}
        role="dialog"
        aria-label="Menu de navigation mobile"
        aria-modal="true"
      >
        {NAV_LINKS.map((link, index) => {
          return (
            <Navlink
              key={index}
              item={{ ...link, className: `${navPadding} ` }}
              activeHash={activeHash}
              setActiveHash={setActiveHash}
            />
          )
        })}

        <Button
          onClick={closeMenu}
          variant="default"
          className="absolute top-4 right-4"
        >
          <X size={20} />
        </Button>
      </div>
    </>
  )
}
