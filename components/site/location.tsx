import { Clock, MapPin, Phone } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { site } from "@/lib/site"

export function Location() {
  return (
    <section id="visit" className="container-page py-20 sm:py-24">
      <SectionHeading
        eyebrow="Find us"
        title={
          <>
            Easy to find. <span className="text-primary">Easier to walk into.</span>
          </>
        }
        description={`${site.location.landmark}. Plenty of parking, all-day reception, and a water cooler that actually works.`}
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-card lg:aspect-auto">
          <iframe
            title="Gym Zone Fitness location"
            src="https://www.google.com/maps?q=Gym+Zone+Fitness+Al+Sajaa+Sharjah&output=embed"
            className="size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9)" }}
          />
        </div>

        <div className="flex flex-col gap-4">
          <InfoCard
            icon={<MapPin className="size-5" />}
            title="Address"
            lines={[site.location.line1, site.location.line2, site.location.landmark]}
            cta={{ label: "Open in Google Maps", href: site.googleMaps }}
          />
          <InfoCard
            icon={<Clock className="size-5" />}
            title="Hours"
            lines={[
              "Sat – Thu · 5:30 – 9:30 AM",
              "Sat – Thu · 2:30 PM – 12 AM",
              "Fri · 4 PM – 10 PM",
            ]}
          />
          <InfoCard
            icon={<Phone className="size-5" />}
            title="Contact"
            lines={[site.phone, "@gymzoneshj on Instagram"]}
            cta={{ label: `Call ${site.phone}`, href: `tel:${site.phone.replace(/\s/g, "")}` }}
          />
        </div>
      </div>
    </section>
  )
}

function InfoCard({
  icon,
  title,
  lines,
  cta,
}: {
  icon: React.ReactNode
  title: string
  lines: string[]
  cta?: { label: string; href: string }
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm font-bold">{title}</div>
        <div className="mt-1 space-y-0.5 text-sm text-muted-foreground">
          {lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
        {cta && (
          <a
            href={cta.href}
            target={cta.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline"
          >
            {cta.label} →
          </a>
        )}
      </div>
    </div>
  )
}
