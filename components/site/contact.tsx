"use client"

import * as React from "react"
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react"

import { InstagramIcon } from "@/components/site/icons"
import { SectionHeading } from "@/components/site/section-heading"
import { site } from "@/lib/site"

const goals = ["Lose weight", "Build muscle", "Stay healthy", "Learn kickboxing", "Just looking"]

export function Contact() {
  const [submitted, setSubmitted] = React.useState(false)
  const [goal, setGoal] = React.useState(goals[0])

  return (
    <section id="contact" className="container-page py-20 sm:py-24">
      <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-background">
        <div className="grid lg:grid-cols-[1fr_1.1fr]">
          <div className="relative flex flex-col gap-8 p-8 sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="Free trial day"
              title={
                <>
                  Walk in. <span className="text-primary">Try it free.</span>
                </>
              }
              description="Drop your details — a coach will message you on WhatsApp to book your free day. No card, no commitment."
            />

            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-background/70"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Phone className="size-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Call us</div>
                  <div className="text-sm font-semibold">{site.phone}</div>
                </div>
              </a>
              <a
                href={site.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-background/70"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Visit us</div>
                  <div className="text-sm font-semibold">{site.location.line1}</div>
                </div>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:bg-background/70 sm:col-span-2"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
                  <InstagramIcon className="size-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Follow on Instagram</div>
                  <div className="text-sm font-semibold">@gymzoneshj</div>
                </div>
              </a>
            </div>
          </div>

          <div className="border-t border-border bg-card/80 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            {submitted ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                <div className="grid size-16 place-items-center rounded-full bg-primary/15 text-primary">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="mt-4 text-2xl font-bold">You're in!</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  A coach will WhatsApp you within the hour to confirm your trial. See you on
                  the floor.
                </p>
                <button
                  className="mt-6 text-sm font-semibold text-primary hover:underline"
                  onClick={() => setSubmitted(false)}
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="flex flex-col gap-4"
              >
                <Field label="Your name">
                  <input
                    required
                    placeholder="Ahmed"
                    className="h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm outline-none transition-colors focus:border-primary focus:bg-background"
                  />
                </Field>
                <Field label="Mobile / WhatsApp">
                  <input
                    required
                    type="tel"
                    placeholder="+971 50 000 0000"
                    className="h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm outline-none transition-colors focus:border-primary focus:bg-background"
                  />
                </Field>
                <Field label="Your goal">
                  <div className="flex flex-wrap gap-2">
                    {goals.map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => setGoal(g)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          goal === g
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Preferred time">
                  <select
                    className="h-11 w-full rounded-xl border border-border bg-background/60 px-4 text-sm outline-none transition-colors focus:border-primary focus:bg-background"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Pick a slot
                    </option>
                    <option>Early morning (5:30 – 8 AM)</option>
                    <option>Mid morning (8 – 9:30 AM)</option>
                    <option>Afternoon (2:30 – 6 PM)</option>
                    <option>Evening (6 – 9 PM)</option>
                    <option>Late evening (9 PM – 12 AM)</option>
                  </select>
                </Field>

                <button
                  type="submit"
                  className="group mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[0_0_32px_oklch(0.78_0.16_72_/_0.35)] transition-all hover:brightness-110 active:translate-y-px"
                >
                  Book my free trial day
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  By submitting you agree to be contacted by Gym Zone via WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </span>
      {children}
    </label>
  )
}
