import { Quote, Star } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { site, testimonials } from "@/lib/site"

export function Testimonials() {
  return (
    <section className="container-page py-20 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Members say"
          title={
            <>
              Don't take it from us. <br />
              <span className="text-primary">Take it from them.</span>
            </>
          }
        />
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3">
          <div className="text-3xl font-extrabold tracking-tight">{site.rating.score}</div>
          <div>
            <div className="flex text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-current" />
              ))}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {site.rating.count} Google reviews
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <Quote className="absolute right-5 top-5 size-6 text-primary/30" />
            <div className="flex text-primary">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-foreground/90">"{t.text}"</p>
            <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
              <div className="grid size-9 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                {t.name.slice(0, 1)}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.when}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
