import { MapPin, Phone } from "lucide-react"

import { InstagramIcon } from "@/components/site/icons"
import { Logo } from "@/components/site/logo"
import { site } from "@/lib/site"

const sections = [
  {
    title: "Train",
    links: [
      { label: "Personal Training", href: "#services" },
      { label: "Kickboxing", href: "#services" },
      { label: "Cycling", href: "#services" },
      { label: "Nutrition", href: "#services" },
    ],
  },
  {
    title: "Gym",
    links: [
      { label: "Coaches", href: "#coaches" },
      { label: "Pricing", href: "#pricing" },
      { label: "Schedule", href: "#schedule" },
      { label: "Virtual Tour", href: "#tour" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Location", href: "#visit" },
      { label: "Book Free Trial", href: "#contact" },
      { label: "Instagram", href: site.instagram },
      { label: "Google Reviews", href: site.googleMaps },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Sajaa's friendliest gym. Modern equipment, real coaches, no ego — since 2015.
          </p>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a
              href={site.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <MapPin className="size-4 text-primary" />
              {site.location.line1}, Sharjah
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Phone className="size-4 text-primary" />
              {site.phone}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <InstagramIcon className="size-4 text-primary" />
              @gymzoneshj
            </a>
          </div>
        </div>

        {sections.map((s) => (
          <div key={s.title} className="flex flex-col gap-3">
            <div className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              {s.title}
            </div>
            <ul className="flex flex-col gap-2 text-sm">
              {s.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Gym Zone Fitness. All rights reserved.</span>
          <span>Made in Sharjah · Powered by hard work</span>
        </div>
      </div>
    </footer>
  )
}
