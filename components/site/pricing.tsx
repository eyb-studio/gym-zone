"use client"

import * as React from "react"
import { Check, Sparkles } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { plans } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("monthly")

  return (
    <section id="pricing" className="container-page py-20 sm:py-24">
      <SectionHeading
        eyebrow="Membership"
        title={
          <>
            Honest pricing.<br />
            <span className="text-primary">No fine print.</span>
          </>
        }
        description="All plans include open-gym access, friendly coaches, and clean facilities. No joining fee. Cancel anytime."
        align="center"
      />

      <div className="mt-10 flex justify-center">
        <div className="inline-flex rounded-full border border-border bg-card p-1">
          {(["monthly", "yearly"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setBilling(opt)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                billing === opt
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt === "monthly" ? "Monthly" : "Yearly"}
              {opt === "yearly" && (
                <span className="ml-1.5 rounded-full bg-primary-foreground/15 px-1.5 py-0.5 text-[10px] font-bold">
                  Save 17%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {plans.map((p) => {
          const price = billing === "monthly" ? p.monthly : Math.round(p.yearly / 12)
          return (
            <article
              key={p.name}
              className={cn(
                "relative flex flex-col gap-6 rounded-3xl border bg-card p-7 transition-all",
                p.highlighted
                  ? "border-primary/60 bg-gradient-to-b from-primary/[0.07] to-card shadow-[0_0_60px_oklch(0.78_0.16_72_/_0.12)]"
                  : "border-border hover:border-primary/30"
              )}
            >
              {p.highlighted && p.cta && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[11px] font-bold tracking-wide text-primary-foreground uppercase">
                  <Sparkles className="mr-1 inline size-3" />
                  {p.cta}
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-5xl font-extrabold tracking-tight">
                  AED {price}
                </span>
                <span className="text-sm font-medium text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        p.highlighted ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary"
                      )}
                    >
                      <Check className="size-3" />
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={cn(
                  "mt-auto inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-all active:translate-y-px",
                  p.highlighted
                    ? "bg-primary text-primary-foreground shadow-[0_0_24px_oklch(0.78_0.16_72_/_0.35)] hover:brightness-110"
                    : "border border-border bg-background text-foreground hover:bg-muted"
                )}
              >
                Start {p.name}
              </a>
            </article>
          )
        })}
      </div>

      <p className="mt-8 text-center text-xs text-muted-foreground">
        Prices in AED. Family & student discounts available on request.
      </p>
    </section>
  )
}
