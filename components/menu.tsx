"use client"

import Image from "next/image"
import { useState } from "react"

const items = [
  {
    name: "בורגר סמאש כפול",
    price: "₪58",
    desc: "שתי קציצות בקר מיושן, גבינת צ'דר נמסה, בצל מקורמל, ורוטב קראש סודי בלחמניית ענן",
    image: "/dish-smash.png",
    tag: "Smash",
  },
  {
    name: "האנטריקוט המעושן",
    price: "₪68",
    desc: "קציצת פרימיום 220 גרם, אסאדו מפורק מעושן, ריבת בצל ואיולי שום שחור",
    image: "/dish-entrecote.png",
    tag: "Signature",
  },
  {
    name: "קריספי צ'יקן מושחת",
    price: "₪54",
    desc: "פרגית במרינדת סויה וג'ינג'ר, ציפוי קראנץ' מטורף, חסה פריכה ומיונז יוזו",
    image: "/dish-chicken.png",
    tag: "Crispy",
  },
  {
    name: "צ'יפס כמהין ופרמז'ן",
    price: "₪26",
    desc: "תפוחי אדמה חתוכים ביד, שמן כמהין לבן, פרמז'ן מגורר דק ועירית",
    image: "/dish-fries.png",
    tag: "Side",
  },
]

export function Menu() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="menu"
      className="border-t border-border bg-section-menu py-28 transition-colors duration-700 md:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-6 block font-mono text-base font-500 uppercase tracking-[0.45em] text-accent md:text-xl">
              02 — התפריט
            </span>
            <h2 className="text-balance font-mono text-[clamp(2.5rem,7vw,6rem)] font-700 uppercase leading-[0.9] tracking-tight text-foreground">
              הקראפט
              <br />
              שעל הצלחת
            </h2>
          </div>
          <p className="max-w-xs text-pretty text-sm font-300 leading-relaxed tracking-wide text-muted-foreground">
            תפריט קצר ומדויק. כל פריט נבנה סביב חומר גלם אחד מושלם — ונאסף סביבו
            בכוונה.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          {/* The razor-thin list */}
          <div
            className={[
              "lg:col-span-8",
              "[&>div]:relative",
              "[&>div]:before:pointer-events-none [&>div]:before:absolute [&>div]:before:inset-x-0 [&>div]:before:top-0 [&>div]:before:h-px [&>div]:before:bg-border [&>div]:before:transition-colors [&>div]:before:content-['']",
              "[&>div]:after:pointer-events-none [&>div]:after:absolute [&>div]:after:inset-x-0 [&>div]:after:bottom-0 [&>div]:after:h-px [&>div]:after:bg-border [&>div]:after:transition-colors [&>div]:after:content-['']",
              "[&>div:not(:first-child)]:before:hidden",
              "[&>div:hover]:after:bg-accent [&>div:focus-visible]:after:bg-accent",
              "[&>div:first-child:hover]:before:bg-accent [&>div:first-child:focus-visible]:before:bg-accent",
              "[&>div:has(+div:hover)]:after:bg-accent [&>div:has(+div:focus-visible)]:after:bg-accent",
              "[&>div[data-active=true]]:after:bg-accent",
              "[&>div:first-child[data-active=true]]:before:bg-accent",
              "[&>div:has(+div[data-active=true])]:after:bg-accent",
            ].join(" ")}
          >
            {items.map((item, i) => (
              <div
                key={item.name}
                data-active={active === i ? true : undefined}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                className="group flex cursor-pointer items-start justify-between gap-6 py-8 transition-colors focus:outline-none"
              >
                {/* Per-dish thumbnail (appears on mobile + as hover cue) */}
                <div className="relative h-20 w-20 shrink-0 overflow-hidden lg:hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>

                <div className="flex-1">
                  <h3
                    className={`text-2xl font-700 tracking-tight transition-colors md:text-3xl ${
                      active === i
                        ? "text-accent"
                        : "text-foreground group-hover:text-accent"
                    }`}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-md text-pretty text-sm font-300 leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-2xl font-500 tracking-tight text-foreground md:text-3xl">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          {/* Sticky feature image — swaps to match the hovered dish */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="relative aspect-[3/4] w-full overflow-hidden lg:sticky lg:top-24">
              {items.map((item, i) => (
                <Image
                  key={item.name}
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className={`object-cover transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-6">
                <span className="font-mono text-xs font-400 uppercase tracking-[0.3em] text-foreground/80">
                  {items[active].tag}
                </span>
                <p className="mt-1 text-lg font-600 tracking-tight text-foreground">
                  {items[active].name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
