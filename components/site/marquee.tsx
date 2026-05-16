const items = [
  "Personal Training",
  "Kickboxing",
  "Cycling",
  "Nutrition Coaching",
  "Private Lessons",
  "Strength & Conditioning",
  "Mobility",
  "Group Classes",
]

export function Marquee() {
  return (
    <section
      aria-hidden
      className="relative overflow-hidden border-y border-border bg-card/40 py-5"
    >
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap will-change-transform">
        {[...items, ...items, ...items].map((label, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-lg font-bold tracking-tight text-foreground/85 sm:text-xl">
              {label}
            </span>
            <span className="size-2 rounded-full bg-primary" />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </section>
  )
}
