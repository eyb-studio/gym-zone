import Image from "next/image"

import { cn } from "@/lib/utils"

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string
  showWordmark?: boolean
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative size-10 overflow-hidden rounded-lg ring-1 ring-primary/40 shadow-[0_0_20px_oklch(0.78_0.16_72_/_0.35)]">
        <Image
          src="/gym-zone-logo.jpg"
          alt="Gym Zone Fitness logo"
          fill
          sizes="40px"
          className="object-cover"
          priority
        />
      </div>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-tight">
            GYM <span className="text-primary">ZONE</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Fitness · Sajaa
          </span>
        </div>
      )}
    </div>
  )
}
