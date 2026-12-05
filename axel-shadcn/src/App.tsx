import { useEffect, useRef, useState, type ReactNode } from "react"
import { flushSync } from "react-dom"
import { Toaster, toast } from "sonner"
import {
  ArrowUp, Check, Code2, FileText, LayoutGrid, Paperclip, Plus, Settings2, ShieldCheck, Upload, Download, Sparkles, Minus, Maximize2, Minimize2, X, RotateCcw, Expand, Pencil,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/* ---------------- data ---------------- */
const NEEDS: [string, string][] = [
  ["Ver el sistema y quién lo usa", "C1"], ["Ver sus contenedores y tecnologías", "C2"],
  ["Entender los componentes de cada API", "C3"], ["Ver cómo funciona cada flujo", "BPMN"],
  ["Saber dónde y cómo corre", "Despliegue"], ["Un documento formal del sistema", "ARQC"],
  ["Describir componentes y criterios", "ARQL"],
]
const CONT = [["Portal clientes", "React", "Portal"], ["API Pagos", "Spring Boot", "API Pagos"], ["Worker conciliación", "Python", "Worker"], ["Base transaccional", "PostgreSQL", "Base datos"], ["Bus de eventos", "Kafka", "Eventos"]]
const FLOWS: [string, number][] = [["Registrar pago", 94], ["Consultar saldo", 91], ["Conciliar transacciones", 88], ["Reversar pago", 86], ["Notificar cliente", 82], ["Alta de cliente", 79], ["Login con MFA", 77], ["Exportar estado de cuenta", 71], ["Calcular comisiones", 64], ["Purga de logs", 38]]
const STEPS = [["Sube el código", "Un .zip del repo, o un cuestionario si es app de proveedor"], ["Dile a Axel qué necesitas", "Él lo traduce a diagramas C4"], ["Confirma lo que encontró", "Contenedores y, si pides BPMN, hasta 8 flujos"], ["Revisa y descarga", "Diagramas .drawio editables y Word"]]
const isDoc = (d: string) => d.startsWith("ARQ")

type CardKind = "up" | "need" | "run" | "pick" | "gen" | "result" | "pilot"
type Msg = { id: number; who: "ax" | "me"; text: string; card?: CardKind; typing?: boolean }
let mid = 0

/* ---------------- diagram ---------------- */
function Diagram({ k, cont, flow }: { k: string; cont: number[]; flow: string }) {
  const W = 560, H = 300
  const bx = (x: number, y: number, w: number, h: number, t: string, s = "", f = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f ? "var(--primary)" : "var(--card)"}" stroke="${f ? "none" : "var(--border)"}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 - (s ? 2 : -4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${f ? "#fff" : "var(--foreground)"}">${t}</text>` +
    (s ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="10" fill="${f ? "#ffffffcc" : "var(--muted-foreground)"}">${s}</text>` : "")
  const ln = (a: number, b: number, c: number, d: number) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(--muted-foreground)" stroke-width="1.3" marker-end="url(#ar)"/>`
  let g = ""
  if (k === "C1") g = bx(30, 120, 110, 60, "Cliente", "Persona") + bx(220, 105, 130, 90, "Sistema de Pagos", "En alcance", true) + bx(420, 50, 110, 54, "Banco Central", "Externo") + bx(420, 196, 110, 54, "Okta", "Identidad") + ln(140, 150, 218, 150) + ln(350, 135, 418, 82) + ln(350, 170, 418, 222)
  else if (k === "C2") {
    const cs = CONT.filter((_, i) => cont.includes(i)); const w = Math.min(120, (W - 60) / Math.max(cs.length, 1) - 10)
    g = `<rect x="16" y="70" width="${W - 32}" height="200" rx="12" fill="none" stroke="var(--primary)" stroke-dasharray="5 4"/>` + bx(W / 2 - 55, 10, 110, 40, "Cliente", "Persona") +
      cs.map((c, i) => { const x = 30 + i * (w + 10); return bx(x, 150, w, 64, c[2], c[1], i === 1) + ln(W / 2, 52, x + w / 2, 148) }).join("")
  } else if (k === "C3") g = ["Controller", "Servicio", "Validador", "Repositorio"].map((t, i) => bx(40 + (i % 2) * 260, 40 + Math.floor(i / 2) * 130, 220, 70, t, "API Pagos", i === 1)).join("") + ln(260, 75, 298, 75) + ln(410, 110, 410, 168) + ln(150, 110, 150, 168)
  else if (k === "BPMN") g = `<text x="24" y="40" font-size="11" fill="var(--muted-foreground)">${flow}</text><circle cx="40" cy="150" r="12" fill="none" stroke="var(--success)" stroke-width="2.5"/>` + ["Recibir", "Validar", "Registrar", "Notificar"].map((t, i) => bx(72 + i * 115, 122, 96, 56, t, "", i === 2) + ln(i ? 72 + i * 115 - 19 : 52, 150, 72 + i * 115 - 2, 150)).join("") + `<circle cx="${72 + 4 * 115 + 6}" cy="150" r="12" fill="none" stroke="var(--destructive)" stroke-width="4"/>`
  else g = `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="12" fill="var(--muted)"/><text x="36" y="44" font-size="11" fill="var(--muted-foreground)">AWS · EKS</text>` + bx(50, 70, 140, 60, "api-pagos", "3 pods", true) + bx(210, 70, 140, 60, "worker", "2 pods") + bx(50, 170, 300, 60, "portal-web", "CloudFront") + bx(380, 70, 140, 60, "RDS", "PostgreSQL") + bx(380, 170, 140, 60, "MSK", "Kafka") + ln(352, 100, 378, 100) + ln(352, 200, 378, 200)
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Vista previa ${k}`} className="block h-auto w-full rounded-md bg-muted/50"
    dangerouslySetInnerHTML={{ __html: `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted-foreground)"/></marker></defs><style>text{font-family:Inter,sans-serif}</style>${g}` }} />
}

function Glyph({ k }: { k: string }) {
  const b = (x: number, y: number, w: number, h: number, f = false) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="2" fill={f ? "var(--primary)" : "none"} stroke={f ? "none" : "var(--primary)"} strokeWidth="1.5" />
  const l = (a: number, c: number, d: number, e: number) => <line key={`l${a}${c}${d}`} x1={a} y1={c} x2={d} y2={e} stroke="var(--primary)" strokeWidth="1.5" opacity=".5" />
  const g = k === "C1" ? [<circle key="p" cx="7" cy="20" r="4" fill="none" stroke="var(--primary)" strokeWidth="1.5" />, l(11, 20, 15, 20), b(15, 14, 12, 12, true), l(27, 17, 31, 11), l(27, 23, 31, 29), b(31, 7, 6, 7), b(31, 26, 6, 7)]
    : k === "C2" ? [<rect key="o" x="4" y="4" width="32" height="32" rx="4" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 2" />, b(9, 10, 9, 8, true), b(22, 10, 9, 8), b(9, 23, 22, 7)]
    : k === "C3" ? [b(6, 6, 12, 12, true), b(22, 6, 12, 12), b(6, 22, 12, 12), b(22, 22, 12, 12)]
    : [<circle key="s" cx="6" cy="20" r="3" fill="none" stroke="var(--primary)" strokeWidth="1.5" />, l(9, 20, 12, 20), b(12, 15, 8, 10, true), l(20, 20, 23, 20), b(23, 15, 8, 10), l(31, 20, 33, 20), <circle key="e" cx="36" cy="20" r="3" fill="var(--primary)" />]
  return <svg viewBox="0 0 40 40" aria-hidden className="size-11 shrink-0 rounded-lg bg-accent p-1">{g}</svg>
}

const Cube = ({ size = 28, mood = "idle", className }: { size?: number; mood?: string; className?: string }) => (
  <span aria-hidden data-mood={mood} className={cn("cube-scene inline-block shrink-0", className)} style={{ ["--s" as string]: size + "px" }}>
    <span className="cube"><i className="f"><b /><b /></i><i className="b" /><i className="r" /><i className="l" /><i className="t" /><i className="u" /></span>
  </span>
)

function AutoHeight({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null), [h, setH] = useState<number | "auto">("auto")
  useEffect(() => { const el = inner.current; if (!el) return; const ro = new ResizeObserver(() => setH(el.offsetHeight)); ro.observe(el); return () => ro.disconnect() }, [])
  return <div className="-m-[3px] overflow-hidden p-[3px] transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none" style={{ height: h === "auto" ? h : h + 6 }}><div ref={inner} className="flow-root">{children}</div></div>
}

function DocPreview({ k }: { k: string }) {
  return <div className="grid aspect-[56/30] w-full place-items-center bg-muted/50"><div className="grid w-[38%] gap-1.5 rounded-sm bg-background p-3 shadow-sm">
    <p className="text-[9px] font-bold text-primary">{k}</p><p className="text-[8px] font-semibold">Sistema de Pagos</p>
    {[100, 92, 96, 70, 88, 60].map((w, i) => <span key={i} className="h-1 rounded-full bg-muted" style={{ width: w + "%" }} />)}</div></div>
}

const Mark = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn("grid size-7 shrink-0 place-items-center rounded-lg bg-primary", className)}>
    <span className="size-[38%] -rotate-45 rounded-full border-[2.5px] border-white border-r-transparent" />
  </span>
)

/* ---------------- app ---------------- */
export default function App() {
  const [logged, setLogged] = useState(false)
  const [step, setStep] = useState(0)
  const [vendor, setVendor] = useState(false)
  const [files, setFiles] = useState<string[]>([])
  const [vq, setVq] = useState<Record<string, string>>({})
  const [dels, setDels] = useState<string[]>(["C1", "C2"])
  const [cont, setCont] = useState<number[]>([])
  const [fl, setFl] = useState<number[]>([0, 1, 2, 3, 4, 5])
  const [tab, setTab] = useState("C1")
  const [auto, setAuto] = useState(false)
  const [model, setModel] = useState("Claude")
  const [cap, setCap] = useState("5")
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [prog, setProg] = useState(0)
  const [rated, setRated] = useState<string | null>(null)
  type Item = { st: "pending" | "ok" | "no"; v: number; busy: boolean; note?: string }
  const [items, setItems] = useState<Record<string, Item>>({})
  const [editing, setEditing] = useState(false)
  const [edit, setEdit] = useState("")
  const [pilotAsked, setPilotAsked] = useState<"no" | "asked" | "done">("no")
  const [countdown, setCountdown] = useState<number | null>(null)
  const [sheet, setSheet] = useState(false)
  const [draft, setDraft] = useState("")
  const [started, setStarted] = useState(false)
  const [big, setBig] = useState(false)
  const [zoom, setZoom] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const endRef = useRef<HTMLDivElement>(null)
  const scRef = useRef<HTMLDivElement>(null)

  const ax = (text: string, card?: CardKind) => {
    const id = ++mid
    setMsgs(m => [...m, { id, who: "ax", text, card, typing: true }])
    setTimeout(() => setMsgs(m => m.map(x => x.id === id ? { ...x, typing: false } : x)), 850)
  }
  const morph = (f: () => void) => {
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!d.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return f()
    d.startViewTransition(() => flushSync(f))
  }
  const me = (text: string) => setMsgs(m => [...m, { id: ++mid, who: "me", text }])

  const pinned = useRef(true), raf = useRef(0)
  const glide = () => {
    const el = scRef.current; if (!el || !pinned.current || raf.current) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.scrollTop = el.scrollHeight; return }
    let pos = el.scrollTop
    const tick = () => { const to = el.scrollHeight - el.clientHeight, d = to - pos
      if (Math.abs(d) < .5) { el.scrollTop = to; raf.current = 0; return }
      pos += d * .085; el.scrollTop = pos; raf.current = requestAnimationFrame(tick) }
    raf.current = requestAnimationFrame(tick)
  }
  useEffect(() => { pinned.current = true; glide() }, [msgs.length]) // eslint-disable-line
  useEffect(() => { const el = scRef.current?.lastElementChild; if (!el) return
    const ro = new ResizeObserver(() => glide()); ro.observe(el); return () => ro.disconnect() }, [logged]) // eslint-disable-line

  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key !== "Escape" || document.querySelector("[data-slot=dialog-content]")) return; if (big) morph(() => setBig(false)); else setSheet(false) }; addEventListener("keydown", k); return () => removeEventListener("keydown", k) }, [big])
  const enter = () => setLogged(true)
  const start = () => { if (started) return; setStarted(true); ax("Empecemos. Sube el .zip del repositorio que quieres documentar.", "up") }

  const run = (n: number, done: () => void) => {
    setProg(0); clearInterval(timer.current); let i = 0
    timer.current = window.setInterval(() => { i++; setProg(i); if (i > n) { clearInterval(timer.current); done() } }, 800)
  }
  const afterUpload = (isVendor: boolean) => {
    setStep(1)
    if (isVendor) { setDels(["C1", "C2", "Despliegue", "ARQC"]); ax("Gracias. Con un cuestionario puedo darte ARQC, C1, C2 y despliegue.", "need") }
    else ax("Listo, ya tengo el código. ¿Qué te gustaría ver de este sistema?", "need")
  }
  const takeFiles = (list: FileList | null) => {
    const z = [...(list ?? [])].map(f => f.name).filter(n => /\.zip$/i.test(n)).slice(0, 3)
    if (!z.length) { toast("Solo archivos .zip"); return }
    setStarted(true); setFiles(z); setVendor(false); me(z.join(", ")); afterUpload(false)
  }
  const analyze = () => {
    setStep(2); me("Analizar · " + dels.join(", ")); ax("Estoy leyendo el código.", "run")
    run(vendor ? 2 : 3, () => { if (vendor) generate(true, true); else { setStep(3); ax("Esto es lo que encontré. Revísalo antes de generar.", "pick") } })
  }
  const generate = (silent = false, fromVendor = false) => {
    setCountdown(null); setStep(4)
    if (!silent) me("Generar")
    ax(fromVendor ? "Generando con la plantilla de la empresa." : silent ? "Piloto: generé con tu selección actual." : "Generando con la plantilla de la empresa.", "gen")
    run(1 + dels.length, () => {
      setStep(5); setItems({}); setEditing(false); setTab(dels.find(d => !isDoc(d)) ?? dels[0] ?? "ARQC")
      ax("Tu primera documentación C4 está lista. Los .drawio son editables.", "result")
      setPilotAsked(p => { if (p === "no") { setTimeout(() => ax("La próxima vez puedo avanzar solo en pasos como elegir flujos, siempre con opción de detenerme. ¿Activo el piloto?", "pilot"), 700); return "asked" } return p })
    })
  }
  // pilot countdown on the review checkpoint
  useEffect(() => {
    if (step !== 3 || !auto) { setCountdown(null); return }
    setCountdown(5)
    const t = window.setInterval(() => setCountdown(c => (c === null ? null : c - 1)), 1000)
    return () => clearInterval(t)
  }, [step, auto])
  useEffect(() => { if (countdown === 0 && step === 3) { if (!cont.length) setCont(CONT.map((_, i) => i)); generate(true) } }, [countdown]) // eslint-disable-line
  const hold = () => setCountdown(null)
  const focusChat = () => {
    if (!started) start()
    setSheet(true)
  }

  const cancel = () => {
    clearInterval(timer.current)
    if (step === 2) { setStep(1); ax("Cancelado. No se generó gasto adicional.", "need") } else { setStep(3); ax("Cancelado. Puedes ajustar y volver a generar.", "pick") }
  }
  const again = () => {
    if (!started) { me("Crear documentación C4"); start(); setSheet(true); return }
    if (step < 5) { setSheet(true); toast("Termina tu primer C4 primero"); return }
    setStep(0); setFiles([]); setVendor(false); setVq({}); setDels(["C1", "C2"]); setRated(null); setItems({}); me("Crear documentación C4"); ax("Vamos con otro. Sube el .zip.", "up")
  }
  const send = () => {
    const v = draft.trim(); if (!v) return; setDraft(""); me(v); const t = v.toLowerCase()
    if (!started && /document|c4|diagrama|zip|repo|empez|arquitectura/.test(t) && !/qu[eé] es/.test(t)) { start(); return }
    if (/c4/.test(t) && /qu[eé]/.test(t)) ax("C4 describe un sistema en niveles de zoom: C1 el contexto, C2 sus contenedores, C3 los componentes de cada uno. Mira las miniaturas del panel.")
    else if (/flujo|bpmn/.test(t)) ax("Un flujo es un recorrido completo, como «Registrar pago». Lo dibujo en BPMN paso a paso.")
    else if (/proveedor|sin c[oó]digo/.test(t) && step === 0) setVendor(true)
    else if (!started) ax("Puedo documentar un sistema a partir de su código. Pulsa «Empezar» o adjunta el .zip con el clip.")
    else ax(step < 5 ? "Anotado. Sigamos con el paso actual; lo tendré en cuenta." : "Anotado. Lo aplico en la próxima versión.")
  }

  const doneN = step >= 5 ? 4 : step >= 4 ? 3 : step >= 2 ? 2 : files.length || (vendor && step >= 1) ? 1 : 0
  const mood = !started ? "idle" : step === 2 || step === 4 ? "busy" : step === 5 ? "done" : "wait"
  const status = !started ? "Disponible" : step === 2 || step === 4 ? "Trabajando…" : countdown ? `Continúo en ${countdown}s` : step === 5 ? "Listo" : "Esperando tu respuesta"
  const curKind: CardKind = (["up", "need", "run", "pick", "gen", "result"] as CardKind[])[step]
  const lastIdx = (k: CardKind) => msgs.map(m => m.card).lastIndexOf(k)
  const diagrams = dels.filter(d => !isDoc(d)), docs = dels.filter(isDoc)
  const flowName = FLOWS[fl[0] ?? 0][0]

  /* ---------- chat cards ---------- */
  const Past = ({ children }: { children: ReactNode }) => <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Check className="size-3.5 text-success" />{children}</p>
  const Steps = ({ items }: { items: string[] }) => (
    <ul className="grid gap-2 text-sm">{items.map((s, i) => (
      <li key={s} className="flex items-center gap-2">
        <span className={cn("grid size-4 place-items-center rounded-full transition-colors duration-300", i < prog ? "bg-success text-white" : i === prog ? "animate-spin border-2 border-accent border-t-primary" : "bg-muted")}>{i < prog && <Check className="size-2.5" strokeWidth={4} />}</span>{s}
      </li>))}</ul>)

  function renderCard(k: CardKind, cur: boolean) {
    if (!cur) {
      const past: Partial<Record<CardKind, string>> = { up: vendor ? `Cuestionario de ${vq.app || "la app"}` : files.join(", "), need: "Pediste " + dels.join(", "), run: "Análisis completo", pick: `${cont.length} contenedores${dels.includes("BPMN") ? ` · ${fl.length} flujos` : ""}`, gen: "Generado con la plantilla C4", result: "Versión anterior" }
      if (past[k]) return <Past>{past[k]}</Past>
    }
    const box = "mt-1 rounded-xl border bg-card p-3.5"
    if (k === "up") return vendor ? (
      <div className={box}><p className="mb-2.5 text-sm font-semibold">App de proveedor, sin código</p>
        <div className="grid gap-2">{[["app", "Nombre de la app"], ["prov", "Proveedor"], ["users", "¿Quién la usa?"], ["host", "¿Dónde corre?"]].map(([k, l]) =>
          <Input key={k} aria-label={l} placeholder={l} value={vq[k] ?? ""} onChange={e => setVq(q => ({ ...q, [k]: e.target.value }))} />)}</div>
        <div className="mt-3 flex gap-2"><Button disabled={Object.values(vq).filter(v => v.trim()).length < 2} onClick={() => { me("Enviar cuestionario"); afterUpload(true) }}>Continuar</Button><Button variant="ghost" onClick={() => setVendor(false)}>Tengo el código</Button></div>
      </div>) : (
      <div className={box}>
        <label onDragOver={e => { e.preventDefault(); e.currentTarget.dataset.hov = "1" }} onDragLeave={e => { delete e.currentTarget.dataset.hov }} onDrop={e => { e.preventDefault(); takeFiles(e.dataTransfer.files) }}
          className="grid cursor-pointer justify-items-center gap-1 rounded-lg border-[1.5px] border-dashed p-5 text-center text-sm transition-colors hover:border-primary hover:bg-accent data-[hov]:border-primary data-[hov]:bg-accent">
          <input type="file" accept=".zip" multiple hidden onChange={e => takeFiles(e.target.files)} />
          <Upload className="size-5 text-primary" /><b>Suelta aquí el .zip del repositorio</b><span className="text-muted-foreground">o haz clic · hasta 3 repos</span>
        </label>
        <div className="mt-2 flex flex-wrap gap-1"><Button variant="link" size="sm" onClick={() => { setFiles(["pagos-core.zip"]); me("Usar pagos-core.zip"); afterUpload(false) }}>Usar un repo de ejemplo</Button><Button variant="link" size="sm" onClick={() => setVendor(true)}>Es una app de proveedor</Button></div>
      </div>)
    if (k === "need") { const chip = (d: string, l: string) => (
        <Tooltip key={d}><TooltipTrigger asChild><ToggleGroupItem value={d} aria-label={`${d}: ${l}`} className="!rounded-full border !border-l px-3.5 text-[13px] font-semibold aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground">{d}</ToggleGroupItem></TooltipTrigger><TooltipContent>{l}</TooltipContent></Tooltip>)
      const group = (t: string, ds: [string, string][]) => <div className="grid gap-1.5"><p className="text-xs text-muted-foreground">{t}</p>
        <ToggleGroup type="multiple" variant="outline" size="sm" disabled={vendor} className="flex flex-wrap justify-start gap-1.5 shadow-none" value={dels.filter(d => ds.some(x => x[1] === d))} onValueChange={v => setDels(s => [...s.filter(d => !ds.some(x => x[1] === d)), ...v])}>{ds.map(([l, d]) => chip(d, l))}</ToggleGroup></div>
      return (
      <div className={box}><p className="mb-2.5 text-sm font-semibold">¿Qué generamos?</p>
        <div className="grid gap-3">{group("Diagramas", NEEDS.filter(n => !isDoc(n[1])))}{group("Documentos", NEEDS.filter(n => isDoc(n[1])))}</div>
        <p className="mt-2.5 text-xs text-muted-foreground">C1 + C2 vienen marcados: es la foto completa del sistema.</p>
        <Button className="mt-3" disabled={!dels.length} onClick={analyze}>Analizar{dels.length > 0 && ` · ${dels.length}`}</Button>
      </div>) }
    if (k === "run" || k === "gen") return (
      <div className={box}><Steps items={k === "run" ? (vendor ? ["Leyendo tus respuestas", "Infiriendo actores y sistemas externos"] : ["Abriendo " + files[0], "Buscando contenedores: apps, APIs y datos", "Siguiendo flujos de punta a punta"]) : ["Aplicando la plantilla C4 de la empresa", ...dels.map(d => "Generando " + d)]} />
        {k === "run" && <p className="mt-2.5 text-xs text-muted-foreground">Tarda un minuto. Puedes seguir navegando.</p>}
        {k === "run" ? <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden>{[86, 64, 112, 96, 74].map((w, i) => <Skeleton key={i} className="h-7 rounded-full" style={{ width: w, animationDelay: `${i * 90}ms` }} />)}</div>
          : <div className="mt-3 grid gap-2" aria-hidden><div className="flex gap-1.5">{diagrams.map(d => <Skeleton key={d} className="h-7 w-10" />)}</div><Skeleton className="aspect-[56/30] w-full" />
            <div className="flex gap-1.5">{[0, 1, 2].map(i => <Skeleton key={i} className="size-9" />)}</div></div>}
        <Button variant="secondary" size="sm" className="mt-3" onClick={cancel}>Cancelar</Button></div>)
    if (k === "pick") { const b = dels.includes("BPMN"); return (
      <div className={box}><p className="mb-1 text-sm font-semibold">Encontré {CONT.length} contenedores{b && ` y ${FLOWS.length} flujos`}</p>
        <p className="mb-2.5 rounded-md bg-muted px-2.5 py-2 text-xs text-muted-foreground">Selecciona los que necesitas. Un contenedor es una app, API o base de datos que se despliega por separado.</p>
        <ToggleGroup type="multiple" variant="outline" size="sm" className="mb-3 flex flex-wrap justify-start gap-1.5 shadow-none" value={cont.map(String)} onValueChange={v => { hold(); setCont(v.map(Number)) }}>
          {CONT.map((c, i) => <ToggleGroupItem key={i} value={String(i)} className="!rounded-full border !border-l px-3 text-xs data-[state=on]:border-primary data-[state=on]:bg-accent data-[state=on]:text-accent-foreground">{c[0]}</ToggleGroupItem>)}
        </ToggleGroup>
        {b ? <>
          <p className="mb-1.5 rounded-md bg-muted px-2.5 py-2 text-xs text-muted-foreground">Un flujo es un recorrido completo, como «Registrar pago». Marqué los que puedo seguir con más confianza. Máximo 8.</p>
          {FLOWS.map(([f, c], i) => { const on = fl.includes(i), dis = !on && fl.length >= 8; return (
            <Label key={f} className={cn("flex min-h-9 cursor-pointer items-center gap-2.5 py-1 text-[13px] font-normal", dis && "opacity-40")}>
              <Checkbox checked={on} disabled={dis} onCheckedChange={() => { hold(); setFl(s => on ? s.filter(x => x !== i) : [...s, i]) }} />
              <span className="flex-1">{f}</span><span className="text-xs tabular-nums text-muted-foreground">{c}%</span>
            </Label>) })}
        </> : <Button variant="link" size="sm" className="px-0" onClick={() => setDels(d => [...d, "BPMN"])}><Plus />Agregar diagramas de flujos (BPMN)</Button>}
        <div className="mt-3 flex flex-wrap items-center gap-2"><Button disabled={!cont.length} onClick={() => generate()}>Generar{b && ` · ${fl.length}/8 flujos`}</Button>
          {countdown !== null && <><Button variant="secondary" onClick={hold}>Revisar yo</Button><span className="text-xs font-semibold text-primary">Piloto: continúo en {countdown}s</span></>}</div>
      </div>) }
    if (k === "result") {
      const all = vendor ? [...new Set([...dels.filter(d => !isDoc(d)), "ARQC"])] : dels, it = items[tab] ?? { st: "pending", v: 1, busy: false }, okN = all.filter(d => items[d]?.st === "ok").length
      const dot = (d: string) => { const st = items[d]?.st; return <span className={cn("size-1.5 rounded-full transition-colors duration-500", st === "ok" ? "bg-success" : st === "no" ? "bg-destructive" : "bg-muted-foreground/40")} /> }
      const acts: [string, typeof Check, () => void, string, boolean?][] = [
        ["Aprobar", Check, () => setItem(tab, { st: "ok" }), "text-success", it.st === "ok"],
        ["Rechazar", X, () => setItem(tab, { st: "no" }), "text-destructive", it.st === "no"],
        ["Editar con prompt", Pencil, () => { setEditing(e => !e); setEdit("") }, "", editing],
        ["Regenerar", RotateCcw, () => rework(tab), ""],
        ["Descargar", Download, () => toast(`${tab} v${it.v} · descarga simulada`), ""]]
      return (
      <div className={box}>
        <Tabs value={tab} onValueChange={v => { setTab(v); setEditing(false) }} className="mb-2"><TabsList className="h-auto flex-wrap">{all.map(d => <TabsTrigger key={d} value={d} className="gap-1.5">{dot(d)}{d}</TabsTrigger>)}</TabsList></Tabs>
        <div className="relative overflow-hidden rounded-md border">
          {it.busy ? <Skeleton className="aspect-[56/30] w-full rounded-none" /> : <div key={tab + it.v} className="fade-in-soft">{isDoc(tab) ? <DocPreview k={tab} /> : <Diagram k={tab} cont={cont} flow={flowName} />}</div>}
          {!isDoc(tab) && !it.busy && <Button variant="secondary" size="icon" className="absolute right-1.5 top-1.5 size-8 bg-background/90 shadow-sm" aria-label="Ampliar diagrama" onClick={() => setZoom(true)}><Expand /></Button>}
          {it.st !== "pending" && !it.busy && <Badge variant="secondary" className={cn("absolute left-1.5 top-1.5 fade-in-soft", it.st === "ok" ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive")}>{it.st === "ok" ? "Aprobado" : "Rechazado"}</Badge>}
        </div>
        <div className="mt-2.5 flex items-center gap-1">
          {acts.map(([l, I, f, c, on]) => <Tooltip key={l}><TooltipTrigger asChild><Button variant="outline" size="icon" aria-label={`${l} ${tab}`} aria-pressed={on} disabled={it.busy} className={cn("size-9", c, on && "bg-accent")} onClick={f}><I /></Button></TooltipTrigger><TooltipContent>{l} {tab}</TooltipContent></Tooltip>)}
          <span className="ml-auto text-xs tabular-nums text-muted-foreground">{tab} · v{it.v}</span>
        </div>
        <AutoHeight>{it.busy ? <p className="fade-in-soft mt-2 text-xs text-muted-foreground">Aplicando cambio en {tab}…</p> : it.note && <p key={it.v} className="fade-in-soft mt-2 flex gap-1.5 rounded-md bg-muted px-2.5 py-1.5 text-xs"><Pencil className="mt-0.5 size-3 shrink-0 text-primary" /><span><b>v{it.v}:</b> {it.note}</span></p>}</AutoHeight>
        <AutoHeight>{editing && <form className="fade-in-soft mt-2 flex gap-1.5" onSubmit={e => { e.preventDefault(); if (!edit.trim()) return; rework(tab, edit.trim()); setEdit(""); setEditing(false) }}>
          <Input autoFocus value={edit} onChange={e => setEdit(e.target.value)} placeholder={`¿Qué cambio en ${tab}?`} aria-label={`Cambio para ${tab}`} className="h-9" />
          <Button size="icon" className="size-9 shrink-0" aria-label="Aplicar cambio"><ArrowUp /></Button></form>}</AutoHeight>
        <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">{okN} de {all.length} aprobados</span>
          <Button size="sm" variant={okN === all.length ? "default" : "secondary"} disabled={!okN} onClick={() => { toast(`Descarga simulada · ${okN} archivos aprobados`); if (okN === all.length) setRated("ok") }}><Download />Descargar aprobados</Button>
        </div>
      </div>) }
    if (k === "pilot") return pilotAsked === "done" ? null : (
      <div className="mt-1 flex gap-2"><Button onClick={() => { setPilotAsked("done"); setAuto(true); me("Activar piloto"); ax("Hecho. Te avisaré antes de avanzar y podrás detenerme.") }}>Activar piloto</Button>
        <Button variant="secondary" onClick={() => { setPilotAsked("done"); me("Ahora no"); ax("Sin problema. Lo encuentras arriba, junto a mi nombre.") }}>Ahora no</Button></div>)
    return null
  }

  const setItem = (d: string, p: Partial<Item>) => setItems(s => ({ ...s, [d]: { ...(s[d] ?? { st: "pending", v: 1, busy: false }), ...p } }))
  const rework = (d: string, why?: string) => {
    const v = (items[d]?.v ?? 1) + 1
    setItem(d, { busy: true, st: "pending" })
    setTimeout(() => { setItem(d, { busy: false, v, note: why ?? "Regenerado con los mismos datos" }); toast(why ? `${d} v${v}: cambio aplicado` : `${d} v${v} regenerado`) }, 1800)
  }

  const chat = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-2.5 border-b py-3 pl-4 pr-2">
        <Cube size={22} mood={mood} className="mx-1" /><div className="flex-1"><p className="text-sm font-semibold leading-tight">Axel</p><p className="text-xs text-muted-foreground">{status}</p></div>
        <Label htmlFor={undefined} className={cn("gap-2 text-xs", auto ? "text-primary" : "text-muted-foreground")}>Piloto
          <Switch checked={auto} onCheckedChange={v => { setAuto(v); toast(v ? "Piloto activado" : "Piloto desactivado") }} aria-label="Piloto automático" /></Label>
        <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label={big ? "Volver a ventana" : "Expandir Axel"} onClick={() => morph(() => setBig(b => !b))}>{big ? <Minimize2 /> : <Maximize2 />}</Button></TooltipTrigger><TooltipContent>{big ? "Volver a ventana" : "Pantalla completa"}</TooltipContent></Tooltip>
        <Button variant="ghost" size="icon" aria-label="Minimizar Axel" onClick={() => big ? morph(() => { setSheet(false); setBig(false) }) : setSheet(false)}><Minus /></Button>
      </div>
      {auto && <div className="border-b bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground">Piloto: avanza solo en pasos reversibles.</div>}
      <div ref={scRef} onWheel={() => { const el = scRef.current!; cancelAnimationFrame(raf.current); raf.current = 0; requestAnimationFrame(() => { pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60 }) }} onTouchMove={() => { cancelAnimationFrame(raf.current); raf.current = 0; const el = scRef.current!; pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60 }} className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-gutter:stable]", big && "[&>*]:mx-auto [&>*]:w-full [&>*]:max-w-3xl")} aria-live="polite">
        {!started && msgs.length === 0 && <div className="grid h-full place-items-center text-center"><div className="grid justify-items-center gap-2"><Cube size={44} className="mb-3" /><p className="text-sm font-semibold">¿En qué te ayudo?</p><p className="max-w-[26ch] text-xs text-muted-foreground">Pulsa «Empezar» en la guía, usa un atajo o adjunta un .zip.</p></div></div>}
        <div className="flex flex-col gap-3.5">
          {msgs.map((m, i) => m.who === "me"
            ? <div key={m.id} className="msg-in max-w-[85%] self-end rounded-2xl rounded-br-sm bg-secondary px-3.5 py-2 text-sm">{m.text}</div>
            : <div key={m.id} className="msg-in flex gap-2.5 text-sm"><Cube size={16} mood="still" className="mx-0.5 mt-1" /><div className="min-w-0 flex-1">
                <AutoHeight>{m.typing ? <span className="typing" aria-label="Axel está escribiendo"><i /><i /><i /></span> : <div key="body" className="fade-in-soft">
                {m.text && <p className="mb-1.5">{m.text}</p>}
                {m.card && <div key={m.card + (m.card === "pilot" || (m.card === curKind && lastIdx(m.card) === i))} className="fade-in-soft">{renderCard(m.card, m.card === "pilot" || (m.card === curKind && lastIdx(m.card) === i))}</div>}</div>}</AutoHeight></div></div>)}
          <div ref={endRef} />
        </div>
      </div>
      <div className={cn("flex w-full flex-wrap items-center gap-1.5 px-3 pt-2", big && "mx-auto max-w-3xl")}>
        <Button variant="outline" size="sm" className="rounded-full text-xs" onClick={again}>Crear documentación C4</Button>
        <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" className="size-8 rounded-full" aria-label="Agregar atajos" onClick={() => toast("Más atajos cuando uses otros agentes")}><Plus /></Button></TooltipTrigger><TooltipContent>Personalizar atajos</TooltipContent></Tooltip>
            <Popover><PopoverTrigger asChild><Button variant="ghost" size="sm" className="ml-auto h-8 gap-1.5 rounded-full px-2.5 text-xs text-muted-foreground" aria-label="Modelo y gasto"><Settings2 />{model} · ${cap}</Button></PopoverTrigger>
              <PopoverContent align="end" side="top" className="grid w-72 gap-3">
                <div className="grid gap-1.5"><Label>Modelo</Label><ToggleGroup type="single" variant="outline" value={model} onValueChange={v => v && setModel(v)}>{["Claude", "Gemini", "OpenAI"].map(m => <ToggleGroupItem key={m} value={m} className="flex-1">{m}</ToggleGroupItem>)}</ToggleGroup></div>
                <div className="grid gap-1.5"><Label>Tope de gasto por trabajo</Label><ToggleGroup type="single" variant="outline" value={cap} onValueChange={v => v && setCap(v)}>{["2", "5", "10"].map(c => <ToggleGroupItem key={c} value={c} className="flex-1">${c}</ToggleGroupItem>)}</ToggleGroup></div>
                <p className="text-xs text-muted-foreground">Corre aislado y solo ve las credenciales de su proveedor.</p>
              </PopoverContent></Popover>
      </div>
      <form className={cn("w-full p-3", big && "mx-auto max-w-3xl pb-6")} onSubmit={e => { e.preventDefault(); send() }}>
        <div className="flex items-center gap-1.5 rounded-xl border bg-background p-1.5 focus-within:border-primary">
          <Button asChild variant="ghost" size="icon" aria-label="Adjuntar .zip"><label className="cursor-pointer"><Paperclip /><input type="file" accept=".zip" multiple hidden onChange={e => { if (step === 0) takeFiles(e.target.files); else toast("Ya tengo un repo en este trabajo"); e.target.value = "" }} /></label></Button>
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Pregúntale lo que sea a Axel" aria-label="Mensaje" className="h-9 flex-1 bg-transparent text-[15px] outline-none" />
          <Button size="icon" aria-label="Enviar"><ArrowUp /></Button>
        </div>
      </form>
    </div>)

  /* ---------- login ---------- */
  if (!logged) return (
    <main className="grid min-h-svh place-items-center p-6">
      <Card className="w-full max-w-sm border-0 shadow-none sm:border sm:shadow-sm">
        <CardHeader><Mark className="mb-4 size-11 rounded-xl" /><CardTitle className="text-3xl tracking-tight">Bienvenida a Axel</CardTitle><CardDescription>Documenta tu arquitectura a partir del código.</CardDescription></CardHeader>
        <CardContent>
          <form className="grid gap-3" onSubmit={e => { e.preventDefault(); enter() }}>
            <Button type="button" variant="secondary" size="lg" onClick={enter}>Continuar con SSO corporativo</Button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground"><Separator className="flex-1" />o<Separator className="flex-1" /></div>
            <Label htmlFor="em" className="sr-only">Correo</Label>
            <Input id="em" type="email" autoComplete="username" defaultValue="laura.mendez@empresa.com" className="h-11" />
            <Button size="lg">Continuar</Button>
            <p className="text-center text-xs text-muted-foreground">Prototipo · primera vez</p>
          </form>
        </CardContent>
      </Card>
    </main>)

  /* ---------- dashboard ---------- */
  const fin = step >= 5
  return (
    <TooltipProvider delayDuration={200}>
      <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[64px_minmax(0,1fr)]">
        <nav aria-label="Dominios" className="sticky top-0 hidden h-svh flex-col items-center gap-1.5 border-r py-4 lg:flex">
          <Cube size={24} mood="still" className="mb-5 mt-1" />
          {[["Arquitectura", LayoutGrid, true], ["Ingeniería · pronto", Code2, false], ["DevSecOps · pronto", ShieldCheck, false]].map(([l, I, on]) => { const Icon = I as typeof Code2; return (
            <Tooltip key={l as string}><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label={l as string} className={cn("size-11 rounded-xl", on ? "bg-accent text-accent-foreground hover:bg-accent" : "text-muted-foreground")} onClick={() => !on && toast("Ingeniería y DevSecOps llegan pronto")}><Icon /></Button></TooltipTrigger><TooltipContent side="right">{l as string}</TooltipContent></Tooltip>) })}
          <Tooltip><TooltipTrigger asChild><button className="mt-auto rounded-full" aria-label="Cerrar sesión" onClick={() => setLogged(false)}><Avatar><AvatarFallback className="text-xs font-semibold">LM</AvatarFallback></Avatar></button></TooltipTrigger><TooltipContent side="right">Cerrar sesión</TooltipContent></Tooltip>
        </nav>

        <main className="mx-auto w-full max-w-[720px] px-5 pb-32 pt-12 sm:px-8 sm:pt-16">
          <p className="mb-2 text-sm text-muted-foreground">Tu primer día con Axel</p>
          <h1 className="max-w-[26ch] text-balance text-[clamp(26px,3vw,34px)] font-bold leading-[1.1] tracking-tight">
            {fin ? <>Tu primera documentación C4 <span className="text-primary">está lista</span>.</> : <>Hola, Laura.</>}
          </h1>

          <Card className="my-7 gap-0 py-0 shadow-none">
            <CardHeader className="border-b py-5 [.border-b]:pb-5">
              <CardTitle className="text-lg">{fin ? "Completaste tu primer C4" : "Tu primera documentación C4"}</CardTitle>
              <CardAction className="flex items-center gap-3 self-center"><Progress value={doneN * 25} className="w-28" aria-label="Progreso" /><span className="text-sm tabular-nums text-muted-foreground">{doneN}/4</span></CardAction>
            </CardHeader>
            <CardContent className="px-6">
              {STEPS.map(([t, s], i) => (
                <div key={t} className={cn("flex items-center gap-3.5 py-3.5", i > 0 && "border-t")}>
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] text-xs font-semibold text-muted-foreground", i < doneN && "border-success bg-success text-white", i === doneN && !fin && "border-primary text-primary")}>{i < doneN ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}</span>
                  <div className="flex-1"><p className={cn("text-sm font-semibold", i < doneN && "text-muted-foreground line-through decoration-border")}>{t}</p><p className="text-[13px] text-muted-foreground">{s}</p></div>
                  {i === doneN && !fin && <Button onClick={focusChat}>{i === 0 ? "Empezar" : "Continuar"}</Button>}
                </div>))}
            </CardContent>
          </Card>

          {fin ? <>
            <Section title="Tu documentación">
              <Row icon={<FileText />} accent title={vendor ? vq.app || "App de proveedor" : files.join(", ")} sub={`${dels.join(" · ")} · hoy`} action={<Button variant="secondary" onClick={() => toast("Descarga simulada en este prototipo")}><Download />Descargar</Button>} />
            </Section>
            <Section title="Lo siguiente">
              <Row icon={<ShieldCheck />} title="Pásalo por Gobernanza antes del comité" sub="Revisa contra principios y te dice qué corregir" action={<Button variant="secondary" onClick={() => toast("Disponible al conectar Gobernanza")}>Probar</Button>} />
              <Row icon={<Sparkles />} title="Documenta otro sistema" sub="Sube otro .zip cuando quieras" action={<Button variant="secondary" onClick={again}>Nuevo</Button>} />
            </Section>
          </> : (
            <Section title="Lo que vas a obtener" right="plantilla C4 de la empresa">
              <div className="grid gap-2 sm:grid-cols-2">
                {[["C1", "Contexto", "Quién lo usa"], ["C2", "Contenedores", "Qué partes tiene"], ["C3", "Componentes", "Cómo está hecho"], ["BPMN", "Flujos", "Qué procesos sigue"]].map(([k, t, s]) => (
                  <div key={k} className="flex items-center gap-3 rounded-xl border p-3"><Glyph k={k} /><div className="min-w-0"><p className="text-sm font-semibold">{t} <span className="font-normal text-muted-foreground">· {k}</span></p><p className="text-xs text-muted-foreground">{s}</p></div></div>))}
              </div>
            </Section>)}

          <p className="mt-7 text-xs text-muted-foreground">Datos de ejemplo · <Button variant="link" size="sm" className="h-auto px-0 text-xs" onClick={() => location.reload()}>Reiniciar primera vez</Button></p>
        </main>

      </div>

      <section role="dialog" aria-label="Axel" aria-hidden={!sheet} inert={!sheet}
        style={{ viewTransitionName: "axel-panel" }}
        className={cn("fixed z-30 flex origin-bottom-right flex-col overflow-hidden bg-background transition-[opacity,transform,translate,scale] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
          big ? "inset-0 lg:left-16 lg:border-l" : "bottom-24 right-4 h-[min(640px,calc(100svh-8rem))] w-[min(400px,calc(100vw-2rem))] rounded-2xl border shadow-2xl",
          sheet ? "scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-[.97] opacity-0 duration-300")}>{chat}</section>
      <div className={cn("fixed bottom-4 right-4 z-30 flex items-center gap-2", big && sheet && "hidden")}>
        {!sheet && !started && <button onClick={focusChat} className="animate-in fade-in slide-in-from-right-3 duration-500 ease-[cubic-bezier(.22,1,.36,1)] rounded-full rounded-br-sm border bg-background px-3 py-1.5 text-xs font-semibold shadow-md">¿Empezamos?</button>}
        <button onClick={() => setSheet(o => !o)} aria-label={sheet ? "Minimizar Axel" : "Abrir Axel"} aria-expanded={sheet}
          className="relative grid size-16 place-items-center rounded-2xl bg-background shadow-lg ring-1 ring-border transition-[translate,box-shadow,scale] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-xl active:scale-95">
          <Cube size={30} mood={mood} />
          {started && step < 5 && !sheet && <span className="absolute -right-1 -top-1 size-3.5 rounded-full border-2 border-background bg-primary" aria-label="Te espera" />}
        </button>
      </div>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-[min(1000px,calc(100vw-2rem))] sm:max-w-[min(1000px,calc(100vw-2rem))]">
          <DialogTitle>{tab} · {flowName && tab === "BPMN" ? flowName : "Sistema de Pagos"}</DialogTitle>
          <DialogDescription className="sr-only">Vista ampliada del diagrama</DialogDescription>
          <div className="overflow-hidden rounded-md border"><Diagram k={tab} cont={cont} flow={flowName} /></div>
        </DialogContent>
      </Dialog>
      <Toaster position="bottom-center" />
    </TooltipProvider>)
}

function Section({ title, right, children }: { title: string; right?: string; children: ReactNode }) {
  return <section className="mb-9"><div className="mb-2 flex items-baseline justify-between"><h2 className="text-[17px] font-semibold">{title}</h2>{right && <span className="text-[13px] text-muted-foreground">{right}</span>}</div>{children}</section>
}
function Row({ icon, title, sub, action, accent }: { icon: ReactNode; title: string; sub: string; action: ReactNode; accent?: boolean }) {
  return <div className="flex items-center gap-3.5 border-b py-3.5 last:border-b-0">
    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full [&_svg]:size-4", accent ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground")}>{icon}</span>
    <div className="flex-1"><p className="text-sm font-semibold">{title}</p><p className="text-[13px] text-muted-foreground">{sub}</p></div>{action}</div>
}
