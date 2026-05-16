import { ArrowRight, MapPin, Star } from "lucide-react"

import { site } from "@/lib/site"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]"
      />

      <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <div className="flex flex-col gap-7">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="flex items-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3 fill-current" />
              ))}
            </span>
            <span className="text-foreground">{site.rating.score}</span>
            <span>·</span>
            <span>{site.rating.count} Google reviews</span>
          </div>

          <h1 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[76px]">
            The <span className="gradient-text">strongest</span> room
            <br />
            in Sajaa.
          </h1>

          <p className="max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            Modern equipment, friendly coaches, and an atmosphere that makes you actually
            want to show up. Personal training, kickboxing, cycling, and nutrition — all
            under one roof in Al Sajaa.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_oklch(0.78_0.16_72_/_0.4)] transition-all hover:brightness-110 active:translate-y-px"
            >
              Claim your free trial day
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#tour"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/50 px-6 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-card"
            >
              Take the 360° tour
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              Al Sajaa, Sharjah
            </span>
            <span className="text-border">·</span>
            <span>Open today till 12 AM</span>
            <span className="text-border">·</span>
            <span>No joining fee</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
              alt="Athlete lifting heavy at Gym Zone"
              className="size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <div className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
                  Next session
                </div>
                <div className="mt-1 text-lg font-bold leading-tight">
                  Kickboxing · 6:30 PM
                </div>
              </div>
              <div className="rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium backdrop-blur">
                4 spots left
              </div>
            </div>
          </div>

          <div className="animate-float absolute -bottom-5 -left-5 hidden w-56 rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur sm:block">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-full bg-primary/15 text-primary">
                <Star className="size-5 fill-current" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Rated by members</div>
                <div className="text-base font-bold">
                  {site.rating.score} <span className="text-muted-foreground">/ 5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-4 -right-4 hidden rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur md:block">
            <div className="text-xs text-muted-foreground">Coaches on floor today</div>
            <div className="mt-2 flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=120&q=80",
                "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=120&q=80",
                "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=120&q=80",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="size-8 rounded-full border-2 border-card object-cover"
                />
              ))}
              <div className="grid size-8 place-items-center rounded-full border-2 border-card bg-primary text-[10px] font-bold text-primary-foreground">
                +2
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
