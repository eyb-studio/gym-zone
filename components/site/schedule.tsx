"use client"

import * as React from "react"
import { Clock } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { schedule } from "@/lib/site"
import { cn } from "@/lib/utils"

const dayIndexByName: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
}

export function Schedule() {
  const [today, setToday] = React.useState<number | null>(null)

  React.useEffect(() => {
    setToday(new Date().getDay())
  }, [])

  return (
    <section id="schedule" className="container-page py-20 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <SectionHeading
          eyebrow="Opening hours"
          title={
            <>
              Open early. <br />
              <span className="text-primary">Closes late.</span>
            </>
          }
          description="Catch a 6 AM lift before work or a 10 PM session after dinner. We're built around the way Sajaa actually trains."
        />

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-3 border-b border-border bg-background/40 px-5 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            <span>Day</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" /> Morning
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" /> Evening
            </span>
          </div>
          {schedule.map((row) => {
            const isToday = today !== null && dayIndexByName[row.day] === today
            return (
              <div
                key={row.day}
                className={cn(
                  "grid grid-cols-[1.1fr_1fr_1fr] items-center gap-3 border-b border-border px-5 py-4 text-sm last:border-b-0 transition-colors",
                  isToday && "bg-primary/[0.06]"
                )}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {row.day}
                  {isToday && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold tracking-wide text-primary-foreground uppercase">
                      Today
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    "tabular-nums",
                    row.morning === "—" ? "text-muted-foreground/60" : "text-foreground"
                  )}
                >
                  {row.morning}
                </span>
                <span className="tabular-nums text-foreground">{row.evening}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
