import { Award, HeartHandshake, Sparkles, Wrench } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"

const reasons = [
  {
    icon: Wrench,
    title: "Latest equipment",
    body: "Plate-loaded rigs, cables, free weights, cardio — we keep it well maintained and we keep upgrading.",
  },
  {
    icon: HeartHandshake,
    title: "Coaches who care",
    body: "Beginner walking in for the first time? Lifter pushing a PR? Same warm room, same supportive coaches.",
  },
  {
    icon: Award,
    title: "10+ years in Sajaa",
    body: "We've been here through every gym opening and closing. We're not going anywhere.",
  },
  {
    icon: Sparkles,
    title: "Clean. Cool. Calm.",
    body: "We air-condition aggressively, sanitize after every session, and play music you can actually train to.",
  },
]

export function Why() {
  return (
    <section className="container-page py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <SectionHeading
          eyebrow="Why Gym Zone"
          title={
            <>
              Built for <span className="text-primary">consistency</span> — not Instagram.
            </>
          }
          description="We're a community gym in Al Sajaa. We invest in equipment, we invest in coaches, and we invest in the room you walk into."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                <r.icon className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
