import Image from "next/image"
import { BrandMark } from "@/components/brand-mark"

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-section-hero"
    >
      {/* Full-bleed moody photograph covering the whole section */}
      <div className="absolute inset-0">
        <Image
          src="/hero-burger.png"
          alt="קראפט בורגר מצולם בתאורה קולנועית כהה"
          fill
          priority
          className="object-cover object-left"
          sizes="100vw"
        />
        {/* gradient so overlapping text stays legible on the right */}
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/80 to-background/20 md:via-background/60 md:to-transparent" />
        <div className="absolute inset-0 bg-background/40 md:bg-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col justify-end px-6 pb-20 pt-36 md:px-12 md:pb-28">
        <div className="md:max-w-[52%] md:self-end md:text-right">
          <span className="mb-8 inline-flex items-baseline gap-2 font-mono text-xs font-400 uppercase tracking-[0.5em] text-accent">
            Est. 2024 —
            <BrandMark className="text-xs" />
          </span>

          <h1 className="text-balance font-mono text-[clamp(2.75rem,6.5vw,6.5rem)] font-700 uppercase leading-[0.9] tracking-tight text-foreground">
            חומרי גלם
            <br />
            <span className="text-muted-foreground">קשוחים.</span>
            <br />
            קראפט בורגר
            <br />
            אמיתי.
          </h1>

          <p className="mt-10 max-w-xl text-pretty text-base font-300 leading-relaxed tracking-wide text-foreground/70 md:ms-auto md:text-lg">
            בשר אנטריקוט מיושן, לחמניות קראפט שנאפות במקום כל בוקר, ורטבים
            שנרקחים באובססיביות. בלי פשרות, בלי קיצורי דרך.
          </p>

          <a
            href="#menu"
            className="group mt-12 inline-flex items-center gap-3 text-lg font-400 tracking-[0.15em] text-foreground"
          >
            <span className="relative">
              לרדת לתפריט הקראפט
              <span className="absolute -bottom-1 right-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <span className="text-accent transition-transform duration-300 group-hover:-translate-x-2">
              ←
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
