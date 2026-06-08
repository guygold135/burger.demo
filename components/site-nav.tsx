"use client"

import { useEffect, useState } from "react"
import { BrandMark } from "@/components/brand-mark"

const links = [
  { label: "הקראפט", href: "#philosophy" },
  { label: "התפריט", href: "#menu" },
  { label: "מהשטח", href: "#proof" },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        {/* Brand-mark (right side in RTL) */}
        <a href="#top" className="group flex items-baseline">
          <BrandMark className="text-xl" withTagline />
        </a>

        {/* Center links */}
        <div className="hidden items-center gap-12 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-300 tracking-[0.35em] text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA (left side in RTL) */}
        <a
          href="#footer"
          className="group relative hidden text-sm font-400 tracking-[0.2em] text-foreground md:inline-block"
        >
          להזמנה מיידית
          <span className="absolute -bottom-1 right-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="תפריט"
          aria-expanded={open}
        >
          <span
            className={`h-px w-7 bg-foreground transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span className={`h-px w-7 bg-foreground transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-px w-7 bg-foreground transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-b border-border bg-background/95 backdrop-blur-md transition-all duration-500 md:hidden ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-6 px-6 py-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-2xl font-700 tracking-tight text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#footer"
            onClick={() => setOpen(false)}
            className="text-2xl font-700 tracking-tight text-accent"
          >
            להזמנה מיידית
          </a>
        </div>
      </div>
    </header>
  )
}
