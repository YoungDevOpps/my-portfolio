"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { HeaderItem } from "./nav-link"

export default function MobileHeaderLink({
  item,
  activeHash,
  setActiveHash,
  onClick,
}: {
  item: HeaderItem
  activeHash: string
  setActiveHash: (hash: string) => void
  onClick?: () => void
}) {
  const [submenuOpen, setSubmenuOpen] = useState(false)

  const handleToggle = () => {
    setSubmenuOpen(!submenuOpen)
  }

  const path = usePathname()

  useEffect(() => {
    setActiveHash(window.location.hash)
  }, [path, setActiveHash])

  const handleLinkClick = (href: string) => {
    if (item.submenu) {
      handleToggle()
      return
    }
    if (href.includes("#")) {
      const hash = "#" + href.split("#")[1]
      setActiveHash(hash)
    } else {
      setActiveHash("")
    }
    if (onClick) onClick()
  }

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return path === "/" && activeHash === href.replace("/", "")
    }
    return path === href
  }

  return (
    <div className="relative w-full">
      <Link
        href={item.href}
        onClick={() => handleLinkClick(item.href)}
        className={`flex w-fit items-center justify-between py-2 text-base transition-all duration-300 hover:text-primary focus:outline-hidden ${
          isActive(item.href) ? "font-semibold text-primary" : "text-muted"
        }`}
      >
        {item.label}
        {item.submenu && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 24 24"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m7 10l5 5l5-5"
            />
          </svg>
        )}
      </Link>
      {submenuOpen && item.submenu && (
        <div className="mt-1 w-full space-y-1 rounded-lg bg-primary/5 p-2">
          {item.submenu.map((subItem, index) => (
            <Link
              key={index}
              href={subItem.href}
              onClick={() => handleLinkClick(subItem.href)}
              className={`block rounded-md px-4 py-2 transition-all duration-300 ${
                isActive(subItem.href)
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-muted hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
