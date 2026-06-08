import Image from "next/image"

export function SocialProof() {
  return (
    <section
      id="proof"
      className="relative overflow-hidden border-t border-border bg-section-proof py-28 transition-colors duration-700 md:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <span className="mb-16 block font-mono text-base font-500 uppercase tracking-[0.45em] text-accent md:text-xl">
          03 — מהשטח
        </span>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <span
              aria-hidden="true"
              className="block font-mono text-[8rem] font-800 leading-[0.6] text-accent md:text-[12rem]"
            >
              &rdquo;
            </span>
            <blockquote className="-mt-6 text-balance font-mono text-[clamp(1.75rem,4.5vw,3.75rem)] font-600 leading-[1.05] tracking-tight text-foreground">
              זה לא עוד המבורגר, זו חוויה קולינרית שמשנה את כל מה שחשבתם על
              סטריט פוד בארץ.
            </blockquote>
            <p className="mt-10 text-sm font-300 tracking-[0.25em] text-muted-foreground">
              — מגזין טיים אאוט
            </p>
          </div>

          <div className="flex flex-col justify-end gap-px md:col-span-4">
            <div className="border-t border-border py-6">
              <p className="text-pretty text-lg font-300 leading-relaxed text-foreground/80">
                &rdquo;חיכינו בתור 40 דקות וזה היה שווה כל שנייה. הסמאש הזה מכור.&rdquo;
              </p>
              <span className="mt-3 block text-xs font-300 tracking-[0.25em] text-muted-foreground">
                דנה ל&apos;. / לקוחה קבועה
              </span>
            </div>
            <div className="border-t border-border py-6">
              <p className="text-pretty text-lg font-300 leading-relaxed text-foreground/80">
                &rdquo;איולי שום שחור על אנטריקוט מעושן? מי חשב על זה. גאוני.&rdquo;
              </p>
              <span className="mt-3 block text-xs font-300 tracking-[0.25em] text-muted-foreground">
                יואב מ&apos;. / שף אורח
              </span>
            </div>
          </div>
        </div>

        {/* Wide moody banner */}
        <div className="relative mt-20 aspect-[16/7] w-full overflow-hidden md:aspect-[21/6]">
          <Image
            src="/philosophy-detail.png"
            alt="מרקם של בשר מיושן בתאורה דרמטית"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-background/30" />
        </div>
      </div>
    </section>
  )
}
