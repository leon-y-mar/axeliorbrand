import * as React from "react"
import { cn } from "@/lib/utils"

/* Axel UI · Group (nuevo, no existe en shadcn)
   Contenedor gris con filas blancas dentro. Radios concéntricos: --r-card = --r-inner + padding 6px. */
function Group({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="group" className={cn("flex flex-col gap-1.5 rounded-[var(--r-card)] bg-secondary p-1.5", className)} {...props} />
}

function GroupItem({ className, asChild, ...props }: React.ComponentProps<"div"> & { asChild?: boolean }) {
  return <div data-slot="group-item" className={cn("group/item relative flex items-center gap-3.5 rounded-[var(--r-inner)] bg-card px-4 py-3.5 shadow-[0_1px_1px_oklch(0.2_0.02_300/.03)] transition-[background-color,box-shadow,translate] duration-300 ease-[var(--ease-out)]", className)} {...props} />
}

/* Fila clicable: hover eleva 1px y aclara; press comprime. */
function GroupButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button data-slot="group-item" className={cn("group/item relative flex w-full items-center gap-3.5 rounded-[var(--r-inner)] bg-card px-4 py-3.5 text-left shadow-[0_1px_1px_oklch(0.2_0.02_300/.03)] outline-none transition-[box-shadow,scale] duration-300 ease-[var(--ease-out)] hover:shadow-[var(--lift)] focus-visible:ring-2 focus-visible:ring-brand/40 active:scale-[.995]", className)} {...props} />
}

export { Group, GroupItem, GroupButton }
