const stats = [
  { value: "28", label: "ימי ליין יישון" },
  { value: "100%", label: "חומרי גלם מקומיים" },
  { value: "0", label: "תוספות תעשייתיות" },
]

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-t border-border bg-section-philosophy py-28 transition-colors duration-700 md:py-40"
    >
      {/* Massive faint background word */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 select-none font-mono text-[26vw] font-800 uppercase leading-none tracking-tighter text-foreground/[0.03]"
      >
        קראפט
      </span>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
        <span className="mb-16 block font-mono text-base font-500 uppercase tracking-[0.45em] text-accent md:text-xl">
          01 — הפילוסופיה
        </span>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">
          {/* Manifesto */}
          <div className="md:col-span-7">
            <h2 className="text-balance font-mono text-[clamp(2rem,5vw,4rem)] font-700 uppercase leading-[0.95] tracking-tight text-foreground">
              מה הופך בורגר
              <br />
              ל<span className="text-accent">פרימיום</span> אמיתי?
            </h2>
            <p className="mt-10 max-w-2xl text-pretty text-lg font-300 leading-relaxed text-foreground/70">
              זה לא מתחיל בצלחת. זה מתחיל בבחירה. אנחנו טוחנים את הבשר טרי כל
              בוקר, מיישנים אנטריקוט ב־28 ליין מבוקר, ואופים את הלחמניות במקום עד
              שהן נושמות. כל רוטב נרקח אצלנו, מאפס, בלי תערובות מוכנות ובלי
              קיצורי דרך.
            </p>
            <p className="mt-6 max-w-2xl text-pretty text-lg font-300 leading-relaxed text-foreground/70">
              פרימיום זה לא מילה על התפריט — זו אובססיה לפרטים שאתם מרגישים
              בכל ביס.
            </p>
          </div>

          {/* Catalog-style numbers */}
          <div className="flex flex-col justify-end gap-px md:col-span-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-6 border-t border-border py-6"
              >
                <span className="text-sm font-300 tracking-[0.25em] text-muted-foreground">
                  {stat.label}
                </span>
                <span className="font-mono text-5xl font-700 tracking-tight text-foreground md:text-6xl">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
