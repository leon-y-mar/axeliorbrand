import { useState, type ReactNode } from "react"
import { toast } from "sonner"
import { ArrowLeft, ArrowUp, Paperclip, Settings2, Star, Sparkles, Check, Download, Inbox, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Group, GroupItem, GroupButton } from "@/components/ui/group"
import { Cube } from "@/components/cube"
import { cn } from "@/lib/utils"

/* Referencias: A–E son los adjuntos del brief; el resto, benchmarks públicos. */
const REFS: Record<string, string> = {
  A: "Lista anidada con acción al hover (adjunto 1)",
  B: "Onboarding con botones píldora negro + contorno (adjunto 2)",
  C: "App de IA: orbe, composer con chips y modelo dentro (adjunto 3)",
  D: "Píldoras de vidrio sobre gradiente (adjunto 4)",
  E: "Moodboard de gradientes cromáticos (adjunto 5)",
}
type Diff = [string, string, string]
type Spec = { id: string; name: string; file: string; why: string; refs: string[]; bench: string; diffs: Diff[]; demo: ReactNode }

function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center gap-2", className)}>{children}</div>
}

export default function SystemDocs({ onBack }: { onBack: () => void }) {
  const [gen, setGen] = useState(true)
  const [stars, setStars] = useState<Record<string, boolean>>({ "Pagos Core": true })
  const [chips, setChips] = useState<string[]>(["C2"])
  const [pilot, setPilot] = useState(true)

  const specs: Spec[] = [
    { id: "button", name: "Button", file: "ui/button.tsx", refs: ["B"], bench: "Vercel Geist, Apple HIG",
      why: "La acción principal es negra: se lee como decisión firme y aguanta cualquier marca corporativa al lado. El gradiente queda en una variante propia, brand, que solo usa Axel cuando genera algo.",
      diffs: [["Forma", "rounded-md", "rounded-full (píldora)"], ["Primario", "púrpura", "tinta casi negra + brillo interior de 1px"], ["Variante nueva", "—", "brand: gradiente púrpura → magenta, solo acciones de Axel"], ["Outline", "borde + sombra", "anillo interior de 1px, hover gris"], ["Ghost", "hover púrpura", "hover gris neutro"], ["Press", "—", "scale .97 en 200ms"], ["lg", "h-10", "h-11, 15px"]],
      demo: <div className="grid gap-3">
        <Row><Button>Enviar a validación</Button><Button variant="brand"><Sparkles />Generar · 2</Button></Row>
        <Row><Button variant="outline">Más tarde</Button><Button variant="secondary">Aprobados</Button><Button variant="ghost">Cancelar</Button></Row>
        <Row><Button size="lg">Continuar con SSO</Button><Button size="icon" aria-label="Enviar"><ArrowUp /></Button><Button size="icon" variant="outline" aria-label="Descargar"><Download /></Button></Row>
      </div> },
    { id: "group", name: "Group", file: "ui/group.tsx · nuevo", refs: ["A"], bench: "Listas agrupadas de iOS, Linear",
      why: "Reemplaza tablas con bordes. Un contenedor gris agrupa filas blancas: se ve la estructura sin dibujar líneas. Las acciones secundarias aparecen al pasar el cursor; en táctil quedan visibles.",
      diffs: [["Existe en shadcn", "no", "Group, GroupItem, GroupButton"], ["Radios", "—", "concéntricos: 20 por fuera, 14 por dentro, 6 de padding"], ["Separación", "border-b", "6px de gris entre filas"], ["Acción secundaria", "siempre visible", "clase .reveal: aparece al hover o con foco"], ["Hover de fila", "fondo gris", "sombra de 1px (lift), sin cambiar color"]],
      demo: <Group className="w-full max-w-sm">{["Pagos Core", "Conciliación", "Notificaciones"].map(n => <GroupItem key={n}>
        <span className="flex-1 text-[15px] font-medium">{n}</span>
        <Button variant="ghost" size="icon-sm" aria-pressed={!!stars[n]} aria-label={`Favorito ${n}`} className={cn(!stars[n] && "reveal")} onClick={() => setStars(s => ({ ...s, [n]: !s[n] }))}><Star className={cn("transition-transform duration-300", stars[n] && "scale-110 fill-current")} /></Button>
      </GroupItem>)}</Group> },
    { id: "badge", name: "Badge", file: "ui/badge.tsx", refs: [], bench: "Estados de Vercel y Linear",
      why: "El estado se lee por un punto y un tinte suave, no por bloques de color. Los entregables C4 usan monoespaciada porque son códigos, no etiquetas.",
      diffs: [["Variantes nuevas", "—", "ok, warn, quiet, brand (con punto), code (mono)"], ["En revisión", "púrpura sólido", "brand: punto con gradiente, el único estado que es de Axel"], ["C1, C2, BPMN", "outline", "code: Geist Mono 11px sobre gris"]],
      demo: <div className="grid gap-3"><Row><Badge variant="ok">Al día</Badge><Badge variant="warn">Desactualizado</Badge><Badge variant="brand">En revisión</Badge><Badge variant="quiet">Sin documentar</Badge></Row>
        <Row>{["C1", "C2", "C3", "BPMN", "ADR-0019"].map(c => <Badge key={c} variant="code">{c}</Badge>)}</Row></div> },
    { id: "axel", name: "Axel: cubo, aura y borde IA", file: "cube.tsx · index.css", refs: ["C", "E"], bench: "Orbe de Siri, modo voz de ChatGPT",
      why: "El color rebelde vive aquí y en ningún otro lado. El aura gira lenta en reposo y rápida cuando Axel trabaja; el borde cromático aparece solo mientras genera. Así el gradiente significa algo: Axel está actuando.",
      diffs: [["Cubo", "caras púrpura planas", "caras iridiscentes: violeta, magenta, durazno"], ["Aura", "—", "gradiente cónico sin filter (no castiga móviles), 14s → 3s si trabaja"], ["Generando", "spinner", "borde .ai-edge cromático que gira + halo"], ["Reduced motion", "—", "todo queda quieto"]],
      demo: <div className="grid w-full max-w-sm gap-4">
        <div className="flex items-center gap-6 px-2"><Cube size={44} glow mood={gen ? "busy" : "idle"} /><Label className="gap-2 text-sm">Generando<Switch checked={gen} onCheckedChange={setGen} /></Label></div>
        <div className={cn("rounded-[var(--r-card)] bg-card p-4 text-sm", gen ? "ai-edge" : "shadow-[var(--lift)]")}>
          <p className={cn("font-medium", gen && "axel-text")}>{gen ? "Dibujando C2 de Portal Clientes…" : "C2 listo para revisar"}</p>
          <Progress value={gen ? 62 : 100} className="mt-3" /></div></div> },
    { id: "composer", name: "Composer", file: "App.tsx · patrón", refs: ["C"], bench: "Claude, ChatGPT, v0",
      why: "Atajos, texto, adjunto, modelo y envío en una sola pieza. El modelo y el tope de gasto quedan a mano sin ocupar una barra propia. El foco se marca con un halo púrpura suave, no con un borde duro.",
      diffs: [["Estructura", "Input + Button", "contenedor de 20px: chips arriba, campo, barra inferior"], ["Modelo", "fila aparte", "píldora dentro del composer"], ["Foco", "ring 3px", "anillo 1px + halo 5px al 10% de púrpura"], ["Enviar", "siempre activo", "deshabilitado hasta que hay texto"]],
      demo: <div className="w-full max-w-sm rounded-[var(--r-card)] bg-card shadow-[var(--lift)] transition-shadow duration-300 focus-within:shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_45%,transparent),0_0_0_5px_color-mix(in_oklab,var(--brand)_10%,transparent)]">
        <div className="flex gap-1.5 overflow-x-auto p-2 pb-0 [scrollbar-width:none]">{["Crear documentación C4", "Resumen de hoy"].map(c => <Button key={c} variant="secondary" size="xs" className="h-7 px-3 text-xs">{c}</Button>)}</div>
        <input placeholder="Pídele algo a Axel" aria-label="Mensaje de ejemplo" className="h-11 w-full bg-transparent px-3.5 text-[15px] outline-none" />
        <div className="flex items-center gap-1 px-2 pb-2"><Button variant="ghost" size="icon-sm" aria-label="Adjuntar"><Paperclip /></Button><Button variant="outline" size="sm" className="h-7 gap-1.5 px-2.5 text-xs text-muted-foreground"><Settings2 />Claude · $5</Button><Button size="icon-sm" className="ml-auto" aria-label="Enviar"><ArrowUp /></Button></div>
      </div> },
    { id: "choice", name: "Tabs, Toggle y Switch", file: "ui/tabs.tsx · toggle.tsx · switch.tsx", refs: ["B"], bench: "Segmented control de Apple",
      why: "Todo control de elección es píldora para que la familia se lea igual. Seleccionar es lila suave, no púrpura sólido. El Piloto es el único switch con gradiente: activa autonomía de Axel.",
      diffs: [["Tabs", "rounded-lg, activo blanco + sombra", "pista píldora, activo con lift de 1px"], ["Toggle on", "accent", "brand-soft + texto brand-ink"], ["Toggle hover", "texto gris", "texto pleno, fondo gris"], ["Switch on", "primary", "gradiente Axel, thumb con sombra"]],
      demo: <div className="grid gap-4">
        <Tabs defaultValue="C2"><TabsList className="font-mono text-[12.5px]">{["C1", "C2", "Despliegue"].map(t => <TabsTrigger key={t} value={t}>{t}</TabsTrigger>)}</TabsList></Tabs>
        <ToggleGroup type="multiple" value={chips} onValueChange={setChips} className="flex flex-wrap gap-1.5">{["C1", "C2", "C3", "BPMN"].map(d => <ToggleGroupItem key={d} value={d} className="!rounded-full bg-card px-3.5 font-mono text-[12.5px] ring-1 ring-border ring-inset aria-pressed:bg-brand-soft aria-pressed:text-brand-ink aria-pressed:ring-brand/50">{d}</ToggleGroupItem>)}</ToggleGroup>
        <Label className="gap-2.5 text-sm">Piloto<Switch checked={pilot} onCheckedChange={setPilot} /></Label></div> },
    { id: "surface", name: "Vidrio y paneles flotantes", file: "ui/sheet.tsx · dialog.tsx · popover.tsx", refs: ["D"], bench: "macOS, Raycast",
      why: "Lo que flota sobre el contenido (lanzador de Axel, burbuja, paneles) es vidrio o tarjeta con sombra larga y suave. El Sheet deja de pegarse al borde: flota con 8px de margen y radio 24.",
      diffs: [["Sheet", "pegado al borde, border-l", "flotante: inset 8px, radio 24, sombra float"], ["Overlay", "negro 50%", "negro 25% + blur 2px"], ["Dialog / Popover", "radio 8, borde", "radio 24 / 20, sin borde, sombra float"], ["Superficie .glass", "—", "card al 72% + blur 14px"]],
      demo: <div className="mesh grid w-full max-w-sm place-items-center gap-3 rounded-[var(--r-card)] p-6">
        <div className="glass flex items-center gap-3 rounded-full py-2 pl-2 pr-5 shadow-[var(--float)]"><span className="grid size-10 place-items-center rounded-full bg-card shadow-[var(--lift)]"><Inbox className="size-4" /></span><span className="text-sm"><b className="block">Pedido nuevo</b><span className="text-muted-foreground">Seguridad · C2</span></span></div>
        <div className="flex items-center gap-2"><span className="glass rounded-full px-3.5 py-2 text-xs font-semibold shadow-[var(--float)]">3 cosas te esperan</span><span className="glass grid size-14 place-items-center rounded-[22px] shadow-[var(--float)]"><Cube size={26} glow /></span></div></div> },
    { id: "input", name: "Input", file: "ui/input.tsx", refs: ["B"], bench: "Stripe Checkout",
      why: "Más alto y más redondo para que conviva con los botones píldora. El foco es un halo de marca, sin cambiar el grosor del borde.",
      diffs: [["Alto", "h-9", "h-10 (h-11 en login)"], ["Radio", "rounded-md", "rounded-xl o full"], ["Fondo", "transparente", "card"], ["Foco", "ring 3px al 50%", "borde púrpura 60% + halo 4px al 12%"]],
      demo: <div className="grid w-full max-w-sm gap-2"><Input placeholder="¿Qué cambio en C2?" /><Input defaultValue="laura.mendez@empresa.com" className="h-11 rounded-full px-5" aria-label="Correo de ejemplo" /></div> },
  ]

  const swatches: [string, string, string][] = [["Tinta", "var(--primary)", "acciones, texto"], ["Fondo", "var(--background)", "lienzo gris cálido"], ["Card", "var(--card)", "superficies"], ["Secondary", "var(--secondary)", "grupos, chips"], ["Brand", "var(--brand)", "#9D44B5 · Axel"], ["Brand soft", "var(--brand-soft)", "selección"], ["Magenta", "var(--magenta)", "solo en gradiente"], ["Sol", "var(--sun)", "solo en gradiente"], ["Eléctrico", "var(--electric)", "solo en gradiente"]]

  return (
    <div className="min-h-svh">
      <header className="glass sticky top-0 z-20 flex items-center gap-3 px-4 py-3 sm:px-8">
        <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft />Volver al espacio</Button>
        <span className="ml-auto hidden text-xs text-muted-foreground sm:block">shadcn/ui new-york-v4 · Tailwind v4 · Geist</span>
      </header>
      <main className="mx-auto max-w-[1080px] px-4 pb-24 sm:px-8">
        <section className="mesh brand-hairline mt-4 grid gap-8 overflow-hidden rounded-[var(--r-panel)] p-6 shadow-[var(--lift)] sm:p-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <h1 className="text-[clamp(34px,5vw,52px)] font-semibold leading-[1.02] tracking-[-.04em]">Axel UI</h1>
            <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed text-muted-foreground">shadcn/ui modificado para Axel. La base es sobria para que un comité corporativo confíe en ella; el color rebelde aparece solo cuando Axel actúa.</p>
            <ol className="mt-6 grid gap-3 text-[15px]">
              {[["El negro decide, el púrpura es Axel.", "Acciones en tinta. Púrpura y gradiente solo para la IA."], ["Grupos, no bordes.", "Gris que agrupa, blanco que contiene, radios concéntricos."], ["Movimiento que confirma.", "Press, hover y aura responden a algo; nada se mueve por decorar."]].map(([t, d], i) =>
                <li key={t} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span><span><b className="font-semibold">{t}</b> <span className="text-muted-foreground">{d}</span></span></li>)}
            </ol>
          </div>
          <div className="relative grid min-h-[220px] place-items-center">
            <Cube size={96} glow mood="idle" />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="px-1 text-2xl font-semibold">Tokens</h2>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Group>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-3">{swatches.map(([n, v, u]) => <div key={n} className="rounded-[var(--r-inner)] bg-card p-2">
                <span className="block h-12 rounded-[10px] ring-1 ring-black/5" style={{ background: v }} /><p className="mt-2 text-xs font-semibold">{n}</p><p className="text-[11px] leading-tight text-muted-foreground">{u}</p></div>)}</div>
              <div className="rounded-[var(--r-inner)] bg-card p-3"><span className="block h-10 rounded-[10px] axel-fill" /><p className="mt-2 text-xs font-semibold">Aura</p><p className="text-[11px] text-muted-foreground">violeta → púrpura → magenta → coral. Nunca de fondo de texto largo, nunca en errores.</p></div>
            </Group>
            <Group>
              <GroupItem className="block">
                <p className="text-xs font-semibold">Radios concéntricos</p>
                <div className="mt-3 rounded-[20px] bg-secondary p-1.5"><div className="grid h-16 place-items-center rounded-[14px] bg-card text-xs text-muted-foreground">14 dentro · 6 padding · 20 fuera</div></div>
                <p className="mt-2 text-[11px] text-muted-foreground">Panel 24 · Card 20 · Interior 14 · Botón píldora</p>
              </GroupItem>
              <GroupItem className="block">
                <p className="text-xs font-semibold">Movimiento</p>
                <svg viewBox="0 0 200 64" className="mt-2 h-16 w-full" aria-label="Curva ease-out cubic-bezier(.22,1,.36,1)"><path d="M4 60 C 48 4, 76 4, 196 4" fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" /><path d="M4 60 H196" stroke="var(--border)" /></svg>
                <p className="text-[11px] text-muted-foreground"><span className="font-mono">cubic-bezier(.22,1,.36,1)</span> · press 200ms · hover 300ms · entradas 500–700ms</p>
              </GroupItem>
            </Group>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="px-1 text-2xl font-semibold">Componentes modificados</h2>
          <p className="mt-1 px-1 text-sm text-muted-foreground">{specs.length} piezas. Cada demo es el componente real que usa el prototipo.</p>
          <nav aria-label="Componentes" className="mt-4 flex flex-wrap gap-1.5 px-1">{specs.map(s => <Button key={s.id} asChild variant="outline" size="xs" className="h-7 px-3 text-xs"><a href={"#c-" + s.id} onClick={e => { e.preventDefault(); document.getElementById("c-" + s.id)?.scrollIntoView({ behavior: "smooth", block: "start" }) }}>{s.name}</a></Button>)}</nav>
          <div className="mt-6 grid gap-5">
            {specs.map(s => <article id={"c-" + s.id} key={s.id} className="scroll-mt-20 rounded-[var(--r-panel)] bg-card p-2 shadow-[var(--lift)]">
              <div className="grid grid-cols-[minmax(0,1fr)] gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><h3 className="text-lg font-semibold">{s.name}</h3><span className="font-mono text-[11px] text-muted-foreground">{s.file}</span></div>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{s.why}</p>
                  <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[360px] text-[13px]">
                    <thead><tr className="text-left text-xs text-muted-foreground"><th className="py-1.5 pr-3 font-medium">Qué</th><th className="py-1.5 pr-3 font-medium">shadcn</th><th className="py-1.5 font-medium">Axel</th></tr></thead>
                    <tbody>{s.diffs.map(([a, b, c]) => <tr key={a} className="border-t align-top"><td className="py-2 pr-3 font-medium">{a}</td><td className="py-2 pr-3 text-muted-foreground line-through decoration-foreground/20">{b}</td><td className="py-2">{c}</td></tr>)}</tbody></table></div>
                  <p className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">{s.refs.map(r => <Badge key={r} variant="brand" title={REFS[r]}>Ref {r}</Badge>)}<span>Benchmark: {s.bench}</span></p>
                </div>
                <div className="grid min-h-[220px] place-items-center rounded-[18px] bg-secondary p-6">{s.demo}</div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="mt-12 grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="px-1 text-2xl font-semibold">Cuándo no usar el gradiente</h2>
            <Group className="mt-4">{["En acciones que deciden por la persona: Enviar, Publicar, Aprobar son tinta.", "En estados semánticos: verde, ámbar y rojo no se mezclan con la marca.", "Más de una pieza con gradiente por zona de la pantalla.", "Como fondo de párrafos o tablas: el texto siempre va sobre card o gris."].map(t => <GroupItem key={t} className="gap-3 py-3 text-sm"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive">×</span>{t}</GroupItem>)}</Group>
          </div>
          <div>
            <h2 className="px-1 text-2xl font-semibold">Referencias</h2>
            <Group className="mt-4">{Object.entries(REFS).map(([k, v]) => <GroupItem key={k} className="gap-3 py-3 text-sm"><Badge variant="brand">Ref {k}</Badge>{v}</GroupItem>)}
              <GroupButton className="gap-3 py-3 text-sm" onClick={() => toast("Benchmarks: vercel.com/geist · developer.apple.com/design · linear.app · raycast.com · ui.shadcn.com")}><Check className="size-4 text-success" /><span className="flex-1">Benchmarks: Vercel Geist, Apple HIG, Linear, Raycast</span><ChevronRight className="reveal size-4 text-muted-foreground" /></GroupButton></Group>
          </div>
        </section>
      </main>
    </div>
  )
}
