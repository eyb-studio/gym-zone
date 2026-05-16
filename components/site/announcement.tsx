import { Sparkles } from "lucide-react"

export function Announcement() {
  return (
    <div className="relative isolate overflow-hidden border-b border-border bg-primary/[0.08]">
      <div className="container-page flex items-center justify-center gap-2 py-2 text-xs sm:text-sm">
        <Sparkles className="size-3.5 text-primary" />
        <span className="font-semibold text-foreground">First week free</span>
        <span className="text-muted-foreground">for new members in May —</span>
        <a href="#contact" className="font-semibold text-primary hover:underline">
          claim yours →
        </a>
      </div>
    </div>
  )
}
