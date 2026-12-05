import { cn } from "@/lib/utils"

/* Axel · cubo 3D con ojos. glow añade el aura (luz de marca) detrás. */
export const Cube = ({ size = 28, mood = "idle", glow = false, className }: { size?: number; mood?: string; glow?: boolean; className?: string }) => {
  const scene = (
    <span aria-hidden data-mood={mood} className={cn("cube-scene inline-block shrink-0", !glow && className)} style={{ ["--s" as string]: size + "px" }}>
      <span className="cube"><i className="f"><b /><b /></i><i className="b" /><i className="r" /><i className="l" /><i className="t" /><i className="u" /></span>
    </span>)
  if (!glow) return scene
  return <span aria-hidden className={cn("relative isolate inline-grid h-fit shrink-0 self-start place-items-center", className)}>{scene}<span className="aura" data-busy={mood === "busy"} /></span>
}
