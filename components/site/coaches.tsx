import { InstagramIcon } from "@/components/site/icons"
import { SectionHeading } from "@/components/site/section-heading"
import { coaches } from "@/lib/site"

export function Coaches() {
  return (
    <section id="coaches" className="container-page py-20 sm:py-24">
      <SectionHeading
        eyebrow="The coaches"
        title={
          <>
            People who <span className="text-primary">remember your name.</span>
          </>
        }
        description="The reason members keep showing up. Every coach on this floor trains here too — same room, same equipment, same standard."
        align="center"
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((c) => (
          <article
            key={c.name}
            className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:border-primary/40"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={c.image}
                alt={c.name}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              <div className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-background/60 text-foreground backdrop-blur">
                <InstagramIcon className="size-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                  {c.role}
                </div>
                <h3 className="mt-1 text-xl font-bold leading-tight text-foreground">
                  {c.name}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{c.bio}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.specialties.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
