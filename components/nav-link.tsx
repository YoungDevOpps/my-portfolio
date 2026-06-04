import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useEffect, useState } from "react"

export type SubmenuItem = {
  label: string
  href: string
}

export type HeaderItem = {
  label: string
  href: string
  className?: string
  submenu?: SubmenuItem[]
}
export default function Navlink({
  item,
  activeHash,
  setActiveHash,
}: {
  item: HeaderItem
  activeHash: string
  setActiveHash: (hash: string) => void
}) {
  const [submenuOpen, setSubmenuOpen] = useState(false)
  const path = usePathname()
  const handleMouseEnter = () => {
    if (item.submenu) {
      setSubmenuOpen(true)
    }
  }
  const handleMouseLeave = () => {
    setSubmenuOpen(false)
  }

  useEffect(() => {
    setActiveHash(window.location.hash)
  }, [path, setActiveHash])

  const handleLinkClick = (href: string) => {
    if (href.includes("#")) {
      const hash = "#" + href.split("#")[1]
      setActiveHash(hash)
    } else {
      setActiveHash("")
    }
  }

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return path === "/" && activeHash === href.replace("/", "")
    }
    return path === href
  }
  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={item.href}
        onClick={() => handleLinkClick(item.href)}
        className={cn(
          item.className,
          `text-17 capitalized relative flex font-medium transition-all duration-300 hover:text-primary ${
            isActive(item.href) ? "text-primary" : "text-muted"
          }`
        )}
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
      {submenuOpen && (
        <div
          className={`absolute left-0 mt-0.5 w-60 rounded-lg bg-white py-2 shadow-lg dark:text-white`}
          data-aos="fade-up"
          data-aos-duration="500"
        >
          {item.submenu?.map((subItem, index) => (
            <Link
              key={index}
              href={subItem.href}
              className={`block px-4 py-2 transition-all duration-300 ${
                isActive(subItem.href)
                  ? "bg-primary/10 text-primary"
                  : "text-black hover:bg-primary/10 hover:text-primary dark:text-white"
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
