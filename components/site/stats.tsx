const stats = [
  { value: "10+", label: "Years in Sajaa" },
  { value: "500+", label: "Active members" },
  { value: "4.5★", label: "Google rating" },
  { value: "60+", label: "Pieces of equipment" },
]

export function Stats() {
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-card p-6 text-center transition-colors hover:bg-card/80"
          >
            <div className="bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              {s.value}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
