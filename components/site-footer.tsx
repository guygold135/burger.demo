"use client"

import type React from "react"
import { useState } from "react"
import { BrandMark } from "@/components/brand-mark"

export function SiteFooter() {
  const [email, setEmail] = useState("")
  const [joined, setJoined] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setJoined(true)
    setEmail("")
  }

  return (
    <footer
      id="footer"
      className="border-t border-border bg-section-menu text-foreground transition-colors duration-700"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        {/* Order CTA — enlarged + accent treatment */}
        <span className="block font-mono text-2xl font-700 uppercase tracking-[0.3em] text-accent md:text-4xl">
          להזמנה מיידית
        </span>
        <a
          href="tel:0737654321"
          className="mt-6 block font-mono text-[clamp(3rem,11vw,9rem)] font-700 leading-[0.9] tracking-tight transition-colors hover:text-accent"
        >
          073-765-4321
        </a>

        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Hours */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-500 tracking-[0.25em] text-foreground/50">
              שעות
            </h3>
            <ul className="mt-5 space-y-2 text-lg font-300">
              <li className="flex justify-between gap-4">
                <span>א&apos;–ה&apos;</span>
                <span className="text-foreground/60">12:00 — 23:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>ו&apos;</span>
                <span className="text-foreground/60">11:00 — 15:00</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>שבת</span>
                <span className="text-foreground/60">צאת שבת — 01:00</span>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-500 tracking-[0.25em] text-foreground/50">
              מיקום
            </h3>
            <p className="mt-5 text-lg font-300 leading-relaxed">
              רחוב לבונטין 14
              <br />
              תל אביב–יפו
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="group mt-4 inline-flex items-center gap-2 text-sm tracking-[0.15em] text-accent"
            >
              ניווט למקום
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
            </a>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-6 md:ps-12">
            <h3 className="flex items-baseline gap-2 text-sm font-500 tracking-[0.25em] text-foreground/50">
              הצטרפו לקלאב של <BrandMark className="text-base" />
            </h3>
            {joined ? (
              <p className="mt-6 text-xl font-300">
                נרשמתם. נתראה סביב הגריל. <span className="text-accent">←</span>
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                className="mt-6 flex items-end gap-4 border-b border-foreground/30 pb-3 focus-within:border-accent"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="האימייל שלכם"
                  className="w-full bg-transparent text-xl font-300 text-foreground placeholder:text-foreground/40 focus:outline-none"
                  aria-label="כתובת אימייל"
                />
                <button
                  type="submit"
                  className="shrink-0 text-sm font-400 tracking-[0.2em] text-accent transition-opacity hover:opacity-70"
                >
                  הרשמה ←
                </button>
              </form>
            )}
            <p className="mt-4 text-sm font-300 text-foreground/50">
              עדכוני תפריט, אירועי טעימות והפתעות. בלי ספאם.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-foreground/20 pt-8 md:flex-row md:items-center">
          <BrandMark className="text-lg" />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-300 tracking-[0.15em] text-foreground/60">
            <a
              href="#top"
              aria-label="אינסטגרם"
              className="inline-flex text-foreground/60 transition-colors hover:text-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#top"
              aria-label="טיקטוק"
              className="inline-flex text-foreground/60 transition-colors hover:text-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a href="#top" className="hover:text-foreground">
              משלוחים
            </a>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-300 tracking-[0.15em] text-foreground/40">
            © 2024 <BrandMark className="text-xs" /> craft burgers
          </span>
        </div>
      </div>
    </footer>
  )
}
