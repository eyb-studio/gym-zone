import { Bike, Dumbbell, Flame, Salad, UserRound, ArrowRight } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { services, type Service } from "@/lib/site"

const iconMap = {
  dumbbell: Dumbbell,
  salad: Salad,
  user: UserRound,
  bike: Bike,
  flame: Flame,
} as const

export function Services() {
  return (
    <section id="services" className="container-page py-20 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Five ways to <span className="text-primary">level up.</span>
            </>
          }
          description="Pick your lane — or rotate through them. Every service is run by a coach who actually trains there."
        />
        <a
          href="#contact"
          className="hidden text-sm font-semibold text-primary transition-colors hover:text-primary/80 sm:inline-flex sm:items-center sm:gap-1.5"
        >
          See pricing <ArrowRight className="size-4" />
        </a>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <ServiceCard
            key={s.title}
            service={s}
            className={i === 0 ? "lg:col-span-2 lg:row-span-1" : ""}
            feature={i === 0}
          />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  className = "",
  feature = false,
}: {
  service: Service
  className?: string
  feature?: boolean
}) {
  const Icon = iconMap[service.icon]
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-[0_0_40px_oklch(0.78_0.16_72_/_0.12)] ${className}`}
    >
      <div className={`relative ${feature ? "aspect-[2/1]" : "aspect-[16/10]"} overflow-hidden`}>
        <img
          src={service.image}
          alt={service.title}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute top-4 left-4 grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg">
          <Icon className="size-5" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.blurb}</p>
        </div>
        <ul className="flex flex-wrap gap-2 pt-1">
          {service.bullets.map((b) => (
            <li
              key={b}
              className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground"
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
