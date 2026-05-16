import { ArrowUpRight, Play } from "lucide-react"

import { SectionHeading } from "@/components/site/section-heading"
import { site } from "@/lib/site"

export function Tour() {
  return (
    <section id="tour" className="container-page py-20 sm:py-24">
      <SectionHeading
        eyebrow="Take a look"
        title={
          <>
            Walk the floor — <span className="text-primary">in 360°.</span>
          </>
        }
        description="Curious before you commit? Spin around the room from your phone. Real space, real equipment, no filters."
        align="center"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <a
          href={site.tour360}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-card"
        >
          <img
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80"
            alt="Gym Zone gym floor"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-background/30 to-background/70" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
            <div className="grid size-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_oklch(0.78_0.16_72_/_0.5)] transition-transform group-hover:scale-110">
              <Play className="size-8 translate-x-0.5 fill-current" />
            </div>
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                360° Virtual Tour
              </div>
              <div className="mt-1 text-2xl font-bold sm:text-3xl">Step inside Gym Zone</div>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              Open on Google
              <ArrowUpRight className="size-3.5" />
            </div>
          </div>
        </a>

        <div className="grid grid-cols-2 gap-5">
          {[
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
          ].map((src, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img
                src={src}
                alt=""
                className="size-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
