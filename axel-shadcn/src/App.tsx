import { useEffect, useRef, useState, type ReactNode } from "react"
import { flushSync } from "react-dom"
import { Toaster, toast } from "sonner"
import {
  ArrowUp, Check, Code2, LayoutGrid, Paperclip, Settings2, ShieldCheck, Download, Minus, Maximize2, Minimize2, X, RotateCcw, Expand, Pencil,
  CalendarClock, GitCompareArrows, MessageSquareText, Inbox, ChevronRight, FileText, Clock, CircleDot, ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/* ================= simulated workspace data ================= */
const STAGES = ["Pedido", "Alcance", "Investigación", "Dibujo", "Validación", "Comité", "Publicado"]
const AXEL_STAGES = [2, 3]
const DELIV: [string, string][] = [["C1", "Contexto: quién lo usa y con qué se conecta"], ["C2", "Contenedores: apps, APIs y datos"], ["C3", "Componentes de una pieza"], ["BPMN", "Flujos de negocio"], ["Despliegue", "Dónde y cómo corre"], ["ARQC", "Documento formal del sistema"]]
const isDoc = (d: string) => d.startsWith("ARQ") || d.startsWith("ADR")

type Sys = { id: string; name: string; owner: string; src: string; docs: string[]; v: number; ago: string; st: "ok" | "drift" | "none" | "review"; cont: [string, string][]; changes?: [string, string][]; adds?: [string, string][]; adrs: string[] }
const SYSTEMS: Sys[] = [
  { id: "pagos", name: "Pagos Core", owner: "Squad Pagos", src: "pagos-core", docs: ["C1", "C2", "BPMN", "Despliegue"], v: 3, ago: "hace 41 días", st: "drift", adrs: ["ADR-0014"],
    cont: [["Portal", "React"], ["API Pagos", "Spring Boot"], ["Worker", "Python"], ["Base datos", "PostgreSQL"], ["Eventos", "Kafka"]],
    changes: [["+", "Redis · caché de sesiones"], ["+", "Antifraude · servicio nuevo"], ["~", "API Pagos ahora llama a Antifraude"]], adds: [["Redis", "Caché"], ["Antifraude", "Java"]] },
  { id: "portal", name: "Portal Clientes", owner: "Squad Canales", src: "portal-web", docs: [], v: 0, ago: "nunca", st: "none", adrs: [],
    cont: [["Web", "React"], ["BFF", "Node.js"], ["CDN", "CloudFront"], ["Auth", "Okta"]] },
  { id: "conc", name: "Conciliación", owner: "Squad Back Office", src: "conciliacion-worker", docs: ["C1", "C2"], v: 2, ago: "hace 8 días", st: "review", adrs: [],
    cont: [["Worker", "Python"], ["Eventos", "Kafka"], ["Base datos", "PostgreSQL"]] },
  { id: "onb", name: "Onboarding Digital", owner: "Squad Adquisición", src: "onboarding-app", docs: ["C1", "C2", "C3"], v: 5, ago: "hace 12 días", st: "ok", adrs: ["ADR-0012"],
    cont: [["App", "Flutter"], ["API", "Go"], ["KYC", "Proveedor"], ["Base datos", "DynamoDB"]] },
  { id: "notif", name: "Notificaciones", owner: "Squad Plataforma", src: "notif-service", docs: ["C1"], v: 1, ago: "hace 3 meses", st: "ok", adrs: [],
    cont: [["API", "Node.js"], ["Cola", "SQS"], ["Push", "Firebase"], ["Email", "SES"]] },
  { id: "core", name: "Core Bancario", owner: "Proveedor · T24", src: "cuestionario", docs: ["ARQC"], v: 2, ago: "hace 6 meses", st: "ok", adrs: [],
    cont: [["Core", "T24"], ["Integración", "IBM MQ"]] },
]
const withAdds = (s: Sys): Sys => s.adds ? { ...s, cont: [...s.cont, ...s.adds] } : s

type Obs = { text: string; fix: string; done?: boolean; busy?: boolean }
type Job = { id: string; title: string; sys: string; by: string; role: string; why: string; due: string; stage: number; dels: string[]; prog?: number; sent?: boolean; ready?: boolean; obs?: Obs[]; comments?: Obs[]; log: string[] }
const JOBS: Job[] = [
  { id: "mig", title: "Migración de Pagos a la nube", sys: "pagos", by: "Martín Ruiz", role: "CTO", why: "Decidir si Pagos Core pasa a AWS este trimestre.", due: "comité jue 10", stage: 5, dels: ["C1", "C2", "Despliegue", "ADR-0019"],
    obs: [{ text: "No se declara el cifrado en reposo de la base de datos.", fix: "Agregué cifrado con KMS al Despliegue v2 y al ADR." }, { text: "Falta el plan de rollback.", fix: "Redacté el rollback por fases en Consecuencias del ADR." }],
    log: ["Gobernanza pre-revisó: 2 observaciones", "Axel generó C1, C2 y Despliegue", "Martín pidió la evaluación"] },
  { id: "sec", title: "Modelo de amenazas · Portal Clientes", sys: "portal", by: "Andrea Vega", role: "Seguridad", why: "Necesita ver por dónde viajan los datos para el análisis de amenazas.", due: "vence vie 11", stage: 0, dels: ["C2", "Despliegue"],
    log: ["Andrea creó el pedido"] },
  { id: "aud", title: "Auditoría anual · Conciliación", sys: "conc", by: "Carla Ríos", role: "Auditoría interna", why: "Evidencia documentada del flujo de conciliación.", due: "vence lun 14", stage: 4, dels: ["C1", "C2"],
    comments: [{ text: "Falta la cola de reintentos entre Worker y Eventos.", fix: "Agregué «Reintentos · SQS» al C2 v3." }, { text: "La base de datos es la réplica de lectura, no la principal.", fix: "Renombré a «Base datos (réplica)» en C1 y C2." }],
    log: ["Diego Paredes dejó 2 comentarios", "Enviado a validación", "Axel generó C1 y C2"] },
  { id: "onbn", title: "Onboarding del equipo · Notificaciones", sys: "notif", by: "Lucía Paz", role: "PMO", why: "Tres personas nuevas entran al squad en enero.", due: "vence mié 16", stage: 3, dels: ["C2", "C3"], prog: 58,
    log: ["Axel está dibujando C2 y C3", "Lucía pidió la documentación"] },
]
type Done = { title: string; by: string; out: string; when: string }
const PAST: Done[] = [
  { title: "Due diligence · Fintech Kora", by: "CTO", out: "C1 + C2 · aprobado", when: "14 nov" },
  { title: "Auditoría SOX · Core Bancario", by: "Auditoría", out: "ARQC · entregado", when: "28 oct" },
  { title: "Rediseño Onboarding Digital", by: "Producto", out: "C1, C2, C3 + ADR-0012 aceptado", when: "12 sep" },
  { title: "Incidente pagos duplicados · Pagos Core", by: "Operaciones", out: "C2 + BPMN · publicado", when: "3 ago" },
]

type CardKind = "req" | "run" | "result" | "handoff" | "drift" | "review" | "adr" | "pick"
type Msg = { id: number; who: "ax" | "me"; text: string; card?: CardKind; typing?: boolean }
type Flow = "req" | "drift" | "review" | "adr" | "notif"
let mid = 0

/* ================= visuals ================= */
function Diagram({ k, sys }: { k: string; sys: Sys }) {
  const W = 560, H = 300
  const bx = (x: number, y: number, w: number, h: number, t: string, s = "", f = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f ? "var(--primary)" : "var(--card)"}" stroke="${f ? "none" : "var(--border)"}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 - (s ? 2 : -4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${f ? "#fff" : "var(--foreground)"}">${t}</text>` +
    (s ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="10" fill="${f ? "#ffffffcc" : "var(--muted-foreground)"}">${s}</text>` : "")
  const ln = (a: number, b: number, c: number, d: number) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(--muted-foreground)" stroke-width="1.3" marker-end="url(#ar)"/>`
  let g = ""
  if (k === "C1") g = bx(30, 120, 110, 60, "Cliente", "Persona") + bx(215, 105, 140, 90, sys.name, "En alcance", true) + bx(420, 50, 110, 54, sys.cont[sys.cont.length - 1][0], "Externo") + bx(420, 196, 110, 54, "Okta", "Identidad") + ln(140, 150, 213, 150) + ln(355, 135, 418, 82) + ln(355, 170, 418, 222)
  else if (k === "C2") {
    const cs = sys.cont, w = Math.min(120, (W - 60) / cs.length - 10)
    g = `<rect x="16" y="70" width="${W - 32}" height="200" rx="12" fill="none" stroke="var(--primary)" stroke-dasharray="5 4"/>` + bx(W / 2 - 55, 10, 110, 40, "Cliente", "Persona") +
      cs.map((c, i) => { const x = 30 + i * (w + 10); return bx(x, 150, w, 64, c[0], c[1], i === 1) + ln(W / 2, 52, x + w / 2, 148) }).join("")
  } else if (k === "C3") g = ["Controller", "Servicio", "Validador", "Repositorio"].map((t, i) => bx(40 + (i % 2) * 260, 40 + Math.floor(i / 2) * 130, 220, 70, t, sys.cont[0][0], i === 1)).join("") + ln(260, 75, 298, 75) + ln(410, 110, 410, 168) + ln(150, 110, 150, 168)
  else if (k === "BPMN") g = `<circle cx="40" cy="150" r="12" fill="none" stroke="var(--success)" stroke-width="2.5"/>` + ["Recibir", "Validar", "Registrar", "Notificar"].map((t, i) => bx(72 + i * 115, 122, 96, 56, t, "", i === 2) + ln(i ? 72 + i * 115 - 19 : 52, 150, 72 + i * 115 - 2, 150)).join("") + `<circle cx="${72 + 4 * 115 + 6}" cy="150" r="12" fill="none" stroke="var(--destructive)" stroke-width="4"/>`
  else g = `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="12" fill="var(--muted)"/><text x="36" y="44" font-size="11" fill="var(--muted-foreground)">AWS · EKS</text>` + sys.cont.slice(0, 4).map((c, i) => bx(50 + (i % 2) * 240, 70 + Math.floor(i / 2) * 100, 200, 60, c[0], c[1], i === 1)).join("")
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${k} de ${sys.name}`} className="block h-auto w-full bg-muted/50"
    dangerouslySetInnerHTML={{ __html: `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted-foreground)"/></marker></defs><style>text{font-family:Inter,sans-serif}</style>${g}` }} />
}
function DocPreview({ k, name }: { k: string; name: string }) {
  return <div className="grid aspect-[56/30] w-full place-items-center bg-muted/50"><div className="grid w-[38%] gap-1.5 rounded-sm bg-background p-3 shadow-sm">
    <p className="text-[9px] font-bold text-primary">{k}</p><p className="text-[8px] font-semibold">{name}</p>
    {[100, 92, 96, 70, 88, 60].map((w, i) => <span key={i} className="h-1 rounded-full bg-muted" style={{ width: w + "%" }} />)}</div></div>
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
const STATUS: Record<Sys["st"], [string, string]> = { ok: ["Al día", "bg-success/12 text-success"], drift: ["Desactualizado", "bg-amber-500/15 text-amber-700 dark:text-amber-400"], none: ["Sin documentar", "bg-muted text-muted-foreground"], review: ["En revisión", "bg-accent text-accent-foreground"] }
const initials = (n: string) => n.split(" ").map(w => w[0]).slice(0, 2).join("")

function Track({ stage }: { stage: number }) {
  return <span className="flex items-center gap-1" aria-label={`Etapa ${stage + 1} de ${STAGES.length}: ${STAGES[stage]}`}>
    {STAGES.map((s, i) => <span key={s} className={cn("h-1.5 rounded-full transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]", i < stage ? "w-3 bg-primary" : i === stage ? "w-6 bg-primary/60" : "w-3 bg-muted")} />)}
  </span>
}
function Section({ title, right, children }: { title: string; right?: string; children: ReactNode }) {
  return <section className="mt-10"><div className="mb-2 flex items-baseline justify-between"><h2 className="text-[17px] font-semibold">{title}</h2>{right && <span className="text-[13px] text-muted-foreground">{right}</span>}</div>{children}</section>
}

/* ================= app ================= */
export default function App() {
  const [logged, setLogged] = useState(false)
  const [systems, setSystems] = useState(SYSTEMS)
  const [jobs, setJobs] = useState(JOBS)
  const [past, setPast] = useState(PAST)
  const [detail, setDetail] = useState<{ t: "job" | "sys"; id: string } | null>(null)
  const [showPast, setShowPast] = useState(false)

  const [ctx, setCtx] = useState<{ flow: Flow; job?: string; sys: string; dels: string[]; done?: boolean; gen?: boolean } | null>(null)
  const [tab, setTab] = useState("C2")
  type Item = { st: "pending" | "ok" | "no"; v: number; busy: boolean; note?: string }
  const [items, setItems] = useState<Record<string, Item>>({})
  const [editing, setEditing] = useState(false)
  const [edit, setEdit] = useState("")
  const [auto, setAuto] = useState(false)
  const [model, setModel] = useState("Claude")
  const [cap, setCap] = useState("5")
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [prog, setProg] = useState(0)
  const [busy, setBusy] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [draft, setDraft] = useState("")
  const [big, setBig] = useState(false)
  const [zoom, setZoom] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const runItems = useRef<string[]>([])
  const scRef = useRef<HTMLDivElement>(null)

  const sysOf = (id: string) => systems.find(s => s.id === id)!
  const jobOf = (id?: string) => jobs.find(j => j.id === id)
  const patchJob = (id: string, p: Partial<Job> | ((j: Job) => Partial<Job>)) => setJobs(js => js.map(j => j.id === id ? { ...j, ...(typeof p === "function" ? p(j) : p) } : j))
  const patchSys = (id: string, p: Partial<Sys>) => setSystems(ss => ss.map(s => s.id === id ? { ...s, ...p } : s))
  const archive = (id: string, out: string) => setJobs(js => { const j = js.find(x => x.id === id); if (j) setPast(p => p.some(x => x.title === j.title) ? p : [{ title: j.title, by: j.role, out, when: "hoy" }, ...p]); return js.filter(x => x.id !== id) })

  const ax = (text: string, card?: CardKind) => {
    const id = ++mid
    setMsgs(m => [...m, { id, who: "ax", text, card, typing: true }])
    setTimeout(() => setMsgs(m => m.map(x => x.id === id ? { ...x, typing: false } : x)), 850)
  }
  const me = (text: string) => setMsgs(m => [...m, { id: ++mid, who: "me", text }])
  const morph = (f: () => void) => {
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!d.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return f()
    d.startViewTransition(() => flushSync(f))
  }

  /* smooth pinned chat scroll */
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
  useEffect(() => { const el = scRef.current?.lastElementChild; if (!el) return; const ro = new ResizeObserver(() => glide()); ro.observe(el); return () => ro.disconnect() }, [logged]) // eslint-disable-line
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key !== "Escape" || document.querySelector("[data-slot=dialog-content],[data-slot=sheet-content]")) return; if (big) morph(() => setBig(false)); else setSheet(false) }; addEventListener("keydown", k); return () => removeEventListener("keydown", k) }, [big]) // eslint-disable-line

  /* Axel keeps working in the background on Notificaciones */
  useEffect(() => {
    if (!logged) return
    const t = setInterval(() => setJobs(js => js.map(j => j.id !== "onbn" || j.ready ? j : (j.prog ?? 0) + (auto ? 6 : 3) >= 100 ? { ...j, prog: 100, ready: true, log: ["Axel terminó de dibujar", ...j.log] } : { ...j, prog: (j.prog ?? 0) + (auto ? 6 : 3) })), 900)
    return () => clearInterval(t)
  }, [logged, auto])
  const onbnReady = !!jobs.find(j => j.id === "onbn")?.ready
  useEffect(() => { if (onbnReady) toast("Axel terminó C2 y C3 de Notificaciones", { description: "Listo para que lo revises." }) }, [onbnReady])

  const run = (list: string[], done: () => void) => {
    runItems.current = list; setBusy(true); setProg(0); clearInterval(timer.current); let i = 0
    timer.current = window.setInterval(() => { i++; setProg(i); if (i >= list.length) { clearInterval(timer.current); setTimeout(() => { setBusy(false); done() }, 450) } }, 900)
  }

  /* ---------- needs (derived from the workspace) ---------- */
  const mig = jobOf("mig"), sec = jobOf("sec"), aud = jobOf("aud"), onbn = jobOf("onbn")
  type Need = { id: string; job?: string; sys?: string; icon: ReactNode; title: string; sub: string; cta: string; go: () => void; urgent?: boolean }
  const needs: Need[] = []
  if (mig && !mig.sent) needs.push({ id: "adr", job: "mig", icon: <CalendarClock />, title: "Comité de arquitectura · jue 10, 10:00", sub: `Migración de Pagos · ${mig.obs!.filter(o => !o.done).length} observaciones de Gobernanza sin resolver`, cta: "Preparar", go: () => start("adr"), urgent: true })
  if (sec && sec.stage === 0) needs.push({ id: "sec", job: "sec", icon: <Inbox />, title: "Pedido nuevo de Andrea Vega · Seguridad", sub: "C2 + Despliegue de Portal Clientes · vence vie 11", cta: "Documentar", go: () => start("req") })
  if (aud && aud.stage === 4) needs.push({ id: "aud", job: "aud", icon: <MessageSquareText />, title: "Diego Paredes comentó el C2 de Conciliación", sub: `${aud.comments!.filter(c => !c.done).length} comentarios · Auditoría vence lun 14`, cta: "Revisar", go: () => start("review") })
  systems.filter(s => s.st === "drift").forEach(s => needs.push({ id: "drift-" + s.id, sys: s.id, icon: <GitCompareArrows />, title: `${s.name} cambió desde su C4 v${s.v}`, sub: `${s.changes?.length ?? 0} cambios en el código · documentación de ${s.ago.replace("hace ", "")}`, cta: "Actualizar", go: () => start("drift", s.id) }))
  if (onbn?.ready) needs.push({ id: "notif", job: "onbn", icon: <Check />, title: "Axel terminó C2 y C3 de Notificaciones", sub: "Revísalo antes de entregarlo a Lucía (PMO)", cta: "Revisar", go: () => start("notif") })

  /* ---------- flows ---------- */
  const open = () => setSheet(true)
  function start(flow: Flow | "new", sysId?: string) {
    if (busy) { open(); toast("Axel está terminando otra tarea"); return }
    open(); setDetail(null); setItems({}); setEditing(false)
    if (flow === "req") { const j = jobOf("sec")!; setCtx({ flow, job: j.id, sys: j.sys, dels: j.dels }); patchJob("sec", { stage: 1 }); me("Documentar el pedido de Seguridad")
      ax(`Andrea necesita ${j.dels.join(" + ")} de Portal Clientes para el modelo de amenazas. Ya tengo el repo portal-web del catálogo: no tienes que subir nada.`, "req") }
    if (flow === "drift") { const s = sysOf(sysId!); setCtx({ flow, sys: s.id, dels: ["C2", "Despliegue"] }); me(`Actualizar ${s.name}`)
      ax(`Comparé ${s.src} con el C4 v${s.v} (${s.ago}). Esto cambió en el código:`, "drift") }
    if (flow === "review") { setCtx({ flow, job: "aud", sys: "conc", dels: ["C1", "C2"] }); me("Revisar los comentarios de Diego"); ax("Diego Paredes, tech lead de Conciliación, dejó 2 comentarios. Puedo aplicarlos por ti.", "review") }
    if (flow === "adr") { setCtx({ flow, job: "mig", sys: "pagos", dels: mig!.dels }); me("Preparar el comité"); ax("Preparé el ADR-0019 y Gobernanza lo pre-revisó contra los principios. Cerremos lo que falta antes del jueves.", "adr") }
    if (flow === "notif") { setCtx({ flow, job: "onbn", sys: "notif", dels: ["C2", "C3"] }); setTab("C2"); me("Revisar Notificaciones"); ax("Esto es lo que dibujé para el onboarding del squad. Apruébalo por pieza.", "result") }
    if (flow === "new") { setCtx(null); me("Crear documentación C4"); ax("¿De qué sistema? Si está en el catálogo, ya tengo su código.", "pick") }
  }
  const generate = () => {
    if (!ctx) return; const s = sysOf(ctx.sys), c = ctx
    me(c.flow === "drift" ? `Actualizar a v${s.v + 1}` : `Generar ${c.dels.join(", ")}`)
    setCtx({ ...c, gen: true }); if (c.job) patchJob(c.job, { stage: 2 })
    ax(auto ? "Piloto activo: lo genero y te aviso al terminar." : "Investigando y dibujando. Puedes seguir con otra cosa.", "run")
    setTimeout(() => c.job && patchJob(c.job, { stage: 3 }), 2000)
    run([`Leyendo ${s.src}`, `Encontré ${withAdds(s).cont.length} contenedores`, "Aplicando la plantilla C4 de la empresa", ...c.dels.filter(d => !isDoc(d)).map(d => "Dibujando " + d)],
      () => { setTab(c.dels.find(d => !isDoc(d)) ?? c.dels[0]); ax("Listo. Revísalo por pieza: aprueba, pide cambios o regenera.", "result") })
  }
  const finish = () => {
    if (!ctx) return; const s = sysOf(ctx.sys), ok = ctx.dels.filter(d => items[d]?.st === "ok")
    setCtx({ ...ctx, done: true })
    if (ctx.flow === "req" && ctx.job) { const jid = ctx.job, j = jobOf(jid)!
      me("Enviar a validación"); patchJob(jid, { stage: 4, log: ["Enviado a Valentina Soto (tech lead) para validar", "Axel generó " + ok.join(", "), ...j.log] })
      patchSys(s.id, { docs: [...new Set([...s.docs, ...ok])], v: s.v + 1, ago: "hoy", st: "review" })
      ax(`Se lo envié a Valentina Soto, tech lead de ${s.name}, para validar. Te aviso cuando responda.`, "handoff")
      setTimeout(() => { toast(`Valentina validó ${ok.join(" + ")} de ${s.name}`, { description: `Axel lo publicó y se lo envió a ${j.by.split(" ")[0]}.` }); patchSys(s.id, { st: "ok" }); patchJob(jid, { stage: 6 }); setTimeout(() => archive(jid, ok.join(" + ") + " · entregado"), 2200) }, 7000) }
    if (ctx.flow === "drift") { me(`Publicar v${s.v + 1}`); patchSys(s.id, { v: s.v + 1, ago: "hoy", st: "ok", changes: undefined, adds: undefined, cont: withAdds(s).cont })
      ax(`${s.name} está al día: C4 v${s.v + 1} publicado en su ficha del portafolio.${auto ? "" : " Con el piloto activo, los cambios menores los actualizo solo y te aviso."}`, "handoff") }
    if (ctx.flow === "notif") { me("Entregar a Lucía"); patchJob("onbn", { stage: 6 }); patchSys("notif", { docs: [...new Set([...s.docs, ...ok])], v: s.v + 1, ago: "hoy" })
      ax("Entregado a Lucía. Quedó publicado en la ficha de Notificaciones para el onboarding.", "handoff"); setTimeout(() => archive("onbn", ok.join(" + ") + " · entregado a PMO"), 2200) }
  }
  const send = () => {
    const raw = draft.trim(), t = raw.toLowerCase(); if (!t) return; setDraft("")
    if (/comit|adr/.test(t) && mig && !mig.sent) return start("adr")
    if (/desactualiz|cambi|drift/.test(t)) { const d = systems.find(s => s.st === "drift"); if (d) return start("drift", d.id); me(raw); return ax("Todo está al día. Reviso tus repos cada noche.") }
    if (/document|c4|diagrama|nuevo/.test(t)) return start("new")
    me(raw)
    if (/pendiente|hoy|resumen/.test(t)) return ax(needs.length ? `Tienes ${needs.length}: ${needs.map(n => n.title.split(" · ")[0]).join("; ")}.` : "Nada urgente hoy.")
    ax("Puedo documentar un sistema, actualizar lo desactualizado, aplicar comentarios o preparar un comité. ¿Qué hacemos?")
  }

  /* ---------- chat cards ---------- */
  const lastIdx = (k: CardKind) => msgs.map(m => m.card).lastIndexOf(k)
  const box = "mt-1 rounded-xl border bg-card p-3.5"
  const Past = ({ children }: { children: ReactNode }) => <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><Check className="size-3.5 text-success" />{children}</p>
  const setItem = (d: string, p: Partial<Item>) => setItems(s => ({ ...s, [d]: { ...(s[d] ?? { st: "pending", v: 1, busy: false }), ...p } }))
  const rework = (d: string, why?: string) => { const v = (items[d]?.v ?? 1) + 1; setItem(d, { busy: true, st: "pending" }); setTimeout(() => { setItem(d, { busy: false, v, note: why ?? "Regenerado con los mismos datos" }); toast(`${d} v${v} listo`) }, 1800) }
  const resolve = (job: string, key: "obs" | "comments", i: number) => {
    patchJob(job, j => ({ [key]: j[key]!.map((o, k) => k === i ? { ...o, busy: true } : o) }))
    setTimeout(() => patchJob(job, j => ({ [key]: j[key]!.map((o, k) => k === i ? { ...o, busy: false, done: true } : o), log: ["Axel aplicó: " + j[key]![i].fix, ...j.log] })), 1600)
  }
  const shown = (s: Sys) => ctx?.flow === "drift" && !ctx.done ? withAdds(s) : s

  function renderCard(k: CardKind, cur: boolean) {
    if (!cur) { const p: Partial<Record<CardKind, string>> = { req: "Pedido configurado", run: "Análisis completo", result: "Revisión registrada", drift: "Cambios revisados", review: "Comentarios gestionados", adr: "ADR preparado", pick: "Sistema elegido" }; return p[k] ? <Past>{p[k]}</Past> : null }
    const s = ctx ? sysOf(ctx.sys) : null
    if (k === "req" && ctx && s) { const j = jobOf(ctx.job); if (!j || j.stage > 1) return <Past>Pedido configurado</Past>; return (
      <div className={box}>
        <div className="mb-3 flex items-start gap-2.5"><Avatar className="size-7"><AvatarFallback className="text-[10px]">{initials(j.by)}</AvatarFallback></Avatar>
          <div className="text-[13px]"><p><b>{j.by}</b> · {j.role} · <span className="text-muted-foreground">{j.due}</span></p><p className="text-muted-foreground">«{j.why}»</p></div></div>
        <ToggleGroup type="multiple" variant="outline" size="sm" className="flex flex-wrap justify-start gap-1.5 shadow-none" value={ctx.dels} onValueChange={v => setCtx({ ...ctx, dels: v })}>
          {DELIV.map(([d, l]) => <Tooltip key={d}><TooltipTrigger asChild><ToggleGroupItem value={d} aria-label={`${d}: ${l}`} className="!rounded-full border !border-l px-3.5 text-[13px] font-semibold aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground">{d}</ToggleGroupItem></TooltipTrigger><TooltipContent>{l}</TooltipContent></Tooltip>)}
        </ToggleGroup>
        <div className="mt-3 flex items-center gap-2 rounded-md bg-muted px-2.5 py-2 text-xs"><Code2 className="size-3.5 shrink-0 text-primary" /><span className="flex-1"><b>{s.src}</b> · rama main · del catálogo</span>
          <Button asChild variant="link" size="sm" className="h-auto p-0 text-xs"><label className="cursor-pointer">Usar un .zip<input type="file" accept=".zip" hidden onChange={e => { if (e.target.files?.[0]) toast(`Usaré ${e.target.files[0].name}`) }} /></label></Button></div>
        <Button className="mt-3" disabled={!ctx.dels.length || busy} onClick={generate}>Generar · {ctx.dels.length}</Button>
      </div>) }
    if (k === "run") return (
      <div className={box}><ul className="grid gap-2 text-sm">{runItems.current.map((t, i) => <li key={t} className="flex items-center gap-2">
        <span className={cn("grid size-4 place-items-center rounded-full transition-colors duration-300", i < prog ? "bg-success text-white" : i === prog ? "animate-spin border-2 border-accent border-t-primary" : "bg-muted")}>{i < prog && <Check className="size-2.5" strokeWidth={4} />}</span>{t}</li>)}</ul>
        <AutoHeight>{busy && <div className="mt-3 grid gap-2" aria-hidden><Skeleton className="aspect-[56/30] w-full" /><div className="flex gap-1.5">{[0, 1, 2, 3, 4].map(i => <Skeleton key={i} className="size-9" />)}</div></div>}</AutoHeight>
      </div>)
    if (k === "result" && ctx && s) {
      const all = ctx.dels.filter(d => !d.startsWith("ADR")), it = items[tab] ?? { st: "pending", v: 1, busy: false }, okN = all.filter(d => items[d]?.st === "ok").length, decided = all.every(d => items[d] && items[d].st !== "pending")
      const dot = (d: string) => { const st = items[d]?.st; return <span className={cn("size-1.5 rounded-full transition-colors duration-500", st === "ok" ? "bg-success" : st === "no" ? "bg-destructive" : "bg-muted-foreground/40")} /> }
      const acts: [string, typeof Check, () => void, string, boolean?][] = [
        ["Aprobar", Check, () => setItem(tab, { st: "ok" }), "text-success", it.st === "ok"], ["Rechazar", X, () => setItem(tab, { st: "no" }), "text-destructive", it.st === "no"],
        ["Editar con prompt", Pencil, () => { setEditing(e => !e); setEdit("") }, "", editing], ["Regenerar", RotateCcw, () => rework(tab), ""], ["Descargar", Download, () => toast(`${tab} v${it.v} · descarga simulada`), ""]]
      const cta = ({ req: "Enviar a validación", drift: `Publicar v${s.v + 1}`, notif: "Entregar a Lucía", review: "Listo", adr: "Listo" } as const)[ctx.flow]
      return (
      <div className={box}>
        <p className="mb-2 text-xs text-muted-foreground">{s.name}</p>
        <Tabs value={tab} onValueChange={v => { setTab(v); setEditing(false) }} className="mb-2"><TabsList className="h-auto flex-wrap">{all.map(d => <TabsTrigger key={d} value={d} className="gap-1.5">{dot(d)}{d}</TabsTrigger>)}</TabsList></Tabs>
        <div className="relative overflow-hidden rounded-md border">
          {it.busy ? <Skeleton className="aspect-[56/30] w-full rounded-none" /> : <div key={tab + it.v} className="fade-in-soft">{isDoc(tab) ? <DocPreview k={tab} name={s.name} /> : <Diagram k={tab} sys={shown(s)} />}</div>}
          {!isDoc(tab) && !it.busy && <Button variant="secondary" size="icon" className="absolute right-1.5 top-1.5 size-8 bg-background/90 shadow-sm" aria-label="Ampliar diagrama" onClick={() => setZoom(true)}><Expand /></Button>}
          {it.st !== "pending" && !it.busy && <Badge variant="secondary" className={cn("fade-in-soft absolute left-1.5 top-1.5", it.st === "ok" ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive")}>{it.st === "ok" ? "Aprobado" : "Rechazado"}</Badge>}
        </div>
        {!ctx.done && <div className="mt-2.5 flex items-center gap-1">
          {acts.map(([l, I, f, c, on]) => <Tooltip key={l}><TooltipTrigger asChild><Button variant="outline" size="icon" aria-label={`${l} ${tab}`} aria-pressed={on} disabled={it.busy} className={cn("size-9", c, on && "bg-accent")} onClick={f}><I /></Button></TooltipTrigger><TooltipContent>{l} {tab}</TooltipContent></Tooltip>)}
          <span className="ml-auto text-xs tabular-nums text-muted-foreground">{tab} · v{it.v}</span>
        </div>}
        <AutoHeight>{it.busy ? <p className="fade-in-soft mt-2 text-xs text-muted-foreground">Aplicando cambio en {tab}…</p> : it.note && <p key={it.v} className="fade-in-soft mt-2 flex gap-1.5 rounded-md bg-muted px-2.5 py-1.5 text-xs"><Pencil className="mt-0.5 size-3 shrink-0 text-primary" /><span><b>v{it.v}:</b> {it.note}</span></p>}</AutoHeight>
        <AutoHeight>{editing && !ctx.done && <form className="fade-in-soft mt-2 flex gap-1.5" onSubmit={e => { e.preventDefault(); if (!edit.trim()) return; rework(tab, edit.trim()); setEdit(""); setEditing(false) }}>
          <Input autoFocus value={edit} onChange={e => setEdit(e.target.value)} placeholder={`¿Qué cambio en ${tab}?`} aria-label={`Cambio para ${tab}`} className="h-9" />
          <Button size="icon" className="size-9 shrink-0" aria-label="Aplicar cambio"><ArrowUp /></Button></form>}</AutoHeight>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">{ctx.done ? <span className="inline-flex items-center gap-1 text-success"><Check className="size-3.5" />Hecho</span> : `${okN} de ${all.length} aprobados`}</span>
          <div className="flex gap-1.5"><Button size="sm" variant="secondary" disabled={!okN} onClick={() => toast(`Descarga simulada · ${okN} archivos`)}><Download />Aprobados</Button>
            {!ctx.done && <Button size="sm" disabled={!decided || !okN} onClick={finish}>{cta}<ArrowRight /></Button>}</div>
        </div>
      </div>) }
    if (k === "drift" && ctx && s) return s.changes && !ctx.gen ? (
      <div className={box}>
        <ul className="grid gap-2 text-sm">{s.changes.map(([op, t]) => <li key={t} className="flex items-center gap-2.5"><span className={cn("grid size-5 place-items-center rounded font-mono text-xs font-bold", op === "+" ? "bg-success/15 text-success" : "bg-amber-500/15 text-amber-700")}>{op}</span>{t}</li>)}</ul>
        <p className="mt-3 text-xs text-muted-foreground">Afecta a C2 y Despliegue. C1 y BPMN siguen vigentes.</p>
        <div className="mt-3 flex gap-2"><Button disabled={busy} onClick={generate}>Actualizar a v{s.v + 1}</Button><Button variant="secondary" onClick={() => { me("Más tarde"); patchSys(s.id, { st: "review" }); ax("Lo dejo marcado para revisar. Te lo recuerdo el viernes.") }}>Más tarde</Button></div>
      </div>) : <Past>Cambios revisados</Past>
    if (k === "review") { const j = jobOf("aud"); if (!j) return <Past>Entregado a Auditoría</Past>; const doneAll = j.comments!.every(c => c.done); return (
      <div className={box}>
        <div className="grid gap-2.5">{j.comments!.map((c, i) => <div key={i} className="rounded-lg border p-2.5 text-[13px]">
          <p className="flex gap-2"><Avatar className="size-5"><AvatarFallback className="text-[9px]">DP</AvatarFallback></Avatar><span className="flex-1">{c.text}</span></p>
          <AutoHeight>{c.done ? <p className="fade-in-soft mt-2 flex items-center gap-1.5 text-xs text-success"><Check className="size-3.5" />{c.fix}</p>
            : <Button size="sm" variant="secondary" className="mt-2" disabled={c.busy} onClick={() => resolve("aud", "comments", i)}>{c.busy ? "Aplicando…" : "Aplicar con Axel"}</Button>}</AutoHeight></div>)}</div>
        <Button className="mt-3" disabled={!doneAll} onClick={() => { me("Marcar como validado"); patchSys("conc", { v: 3, ago: "hoy", st: "ok", cont: [["Worker", "Python"], ["Eventos", "Kafka"], ["Reintentos", "SQS"], ["Réplica", "PostgreSQL"]] }); patchJob("aud", { stage: 6 }); ax("Validado y entregado a Carla (Auditoría), con el historial de cambios como evidencia.", "handoff"); setTimeout(() => archive("aud", "C1 + C2 v3 · entregado a Auditoría"), 2200) }}>Validado · entregar a Auditoría</Button>
      </div>) }
    if (k === "adr") { const j = jobOf("mig"); if (!j) return <Past>Decisión registrada</Past>; const left = j.obs!.filter(o => !o.done).length; return (
      <div className={box}>
        <div className="flex items-center gap-2"><FileText className="size-4 shrink-0 text-primary" /><p className="flex-1 text-sm font-semibold">ADR-0019 · Migrar Pagos Core a AWS</p><Badge variant="secondary">{j.stage === 6 ? "Aceptado" : j.sent ? "En comité" : "Propuesto"}</Badge></div>
        <dl className="mt-2.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[13px]">
          <dt className="text-muted-foreground">Contexto</dt><dd>El datacenter vence en 2027 y Pagos escala mal en picos.</dd>
          <dt className="text-muted-foreground">Decisión</dt><dd>Migrar a EKS + RDS por fases, empezando por API Pagos.</dd>
          <dt className="text-muted-foreground">Adjuntos</dt><dd className="flex flex-wrap gap-1">{j.dels.filter(d => !d.startsWith("ADR")).map(d => <Badge key={d} variant="outline" className="font-mono">{d}</Badge>)}</dd>
        </dl>
        <Separator className="my-3" />
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold"><ShieldCheck className="size-3.5 text-primary" />Gobernanza · {8 - left} de 8 principios cumplen</p>
        <div className="grid gap-2">{j.obs!.map((o, i) => <div key={i} className="rounded-lg border p-2.5 text-[13px]"><p>{o.text}</p>
          <AutoHeight>{o.done ? <p className="fade-in-soft mt-1.5 flex items-center gap-1.5 text-xs text-success"><Check className="size-3.5" />{o.fix}</p>
            : <Button size="sm" variant="secondary" className="mt-2" disabled={o.busy} onClick={() => resolve("mig", "obs", i)}>{o.busy ? "Resolviendo…" : "Resolver con Axel"}</Button>}</AutoHeight></div>)}</div>
        {!j.sent ? <Button className="mt-3" disabled={left > 0} onClick={() => { me("Enviar al comité"); patchJob("mig", { sent: true, log: ["Solicitud enviada al comité con ADR-0019", ...j.log] })
            ax("Enviado con C1, C2, Despliegue y ADR-0019. El miércoles te preparo 3 slides de resumen.", "handoff")
            setTimeout(() => { toast("Comité: aprobado con condiciones", { description: "ADR-0019 pasó a Aceptado. Axel lo publicó en Pagos Core." }); patchSys("pagos", { adrs: ["ADR-0014", "ADR-0019"] }); patchJob("mig", { stage: 6 }); setTimeout(() => archive("mig", "ADR-0019 aceptado con condiciones"), 2500) }, 9000) }}>Enviar solicitud al comité</Button>
          : <p className="mt-3 text-xs text-muted-foreground">Solicitud enviada · jue 10, 10:00</p>}
      </div>) }
    if (k === "pick") return ctx ? <Past>Sistema elegido</Past> : (
      <div className={box}><div className="flex flex-wrap gap-1.5">{systems.map(x => <Button key={x.id} variant="outline" size="sm" className="rounded-full" onClick={() => {
        const id = "new-" + x.id + "-" + mid; setJobs(js => [...js, { id, title: `Documentación · ${x.name}`, sys: x.id, by: "Laura Méndez", role: "Iniciativa propia", why: "Mantener la documentación al día.", due: "sin fecha", stage: 1, dels: ["C1", "C2"], log: ["Creaste el trabajo"] }])
        setCtx({ flow: "req", job: id, sys: x.id, dels: ["C1", "C2"] }); me(x.name); ax(`${x.name}: tengo ${x.src} del catálogo. ¿Qué genero?`, "req") }}>{x.name}</Button>)}
        <Button asChild variant="ghost" size="sm" className="rounded-full"><label className="cursor-pointer"><Paperclip />Subir .zip<input type="file" accept=".zip" hidden onChange={e => e.target.files?.[0] && toast(`Recibí ${e.target.files[0].name}`)} /></label></Button></div></div>)
    return null
  }

  /* ---------- chat ---------- */
  const mood = busy ? "busy" : needs.length ? "wait" : "idle"
  const status = busy ? "Trabajando…" : auto ? "Piloto activo" : "Disponible"
  const chat = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-2.5 border-b py-3 pl-4 pr-2">
        <Cube size={22} mood={mood} className="mx-1" /><div className="flex-1"><p className="text-sm font-semibold leading-tight">Axel</p><p className="text-xs text-muted-foreground">{status}</p></div>
        <Label className={cn("gap-2 text-xs", auto ? "text-primary" : "text-muted-foreground")}>Piloto<Switch checked={auto} onCheckedChange={v => { setAuto(v); toast(v ? "Piloto activado: avanzo solo en pasos reversibles" : "Piloto desactivado") }} aria-label="Piloto automático" /></Label>
        <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label={big ? "Volver a ventana" : "Expandir Axel"} onClick={() => morph(() => setBig(b => !b))}>{big ? <Minimize2 /> : <Maximize2 />}</Button></TooltipTrigger><TooltipContent>{big ? "Volver a ventana" : "Pantalla completa"}</TooltipContent></Tooltip>
        <Button variant="ghost" size="icon" aria-label="Minimizar Axel" onClick={() => big ? morph(() => { setSheet(false); setBig(false) }) : setSheet(false)}><Minus /></Button>
      </div>
      <div ref={scRef} onWheel={() => { const el = scRef.current!; cancelAnimationFrame(raf.current); raf.current = 0; requestAnimationFrame(() => { pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60 }) }}
        className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-gutter:stable]", big && "[&>*]:mx-auto [&>*]:w-full [&>*]:max-w-3xl")} aria-live="polite">
        {msgs.length === 0 && <div className="grid min-h-full content-center justify-items-center gap-2 text-center">
          <Cube size={44} className="mb-3" /><p className="text-sm font-semibold">¿En qué te ayudo, Laura?</p>
          <p className="max-w-[30ch] text-xs text-muted-foreground">{needs.length ? `Tienes ${needs.length} ${needs.length === 1 ? "pendiente" : "pendientes"}. Empieza por una:` : "Todo al día."}</p>
          <div className="mt-2 grid w-full max-w-xs gap-1.5">{needs.slice(0, 3).map(n => <Button key={n.id} variant="outline" size="sm" className="h-auto justify-start whitespace-normal py-2 text-left text-xs" onClick={n.go}><b>{n.cta}</b>{n.title.split(" · ")[0]}</Button>)}</div></div>}
        <div className="flex flex-col gap-3.5">
          {msgs.map((m, i) => m.who === "me"
            ? <div key={m.id} className="msg-in max-w-[85%] self-end rounded-2xl rounded-br-sm bg-secondary px-3.5 py-2 text-sm">{m.text}</div>
            : <div key={m.id} className="msg-in flex gap-2.5 text-sm"><Cube size={16} mood="still" className="mx-0.5 mt-1" /><div className="min-w-0 flex-1"><AutoHeight>
                {m.typing ? <span className="typing" aria-label="Axel está escribiendo"><i /><i /><i /></span> : <div className="fade-in-soft">
                  {m.text && <p className="mb-1.5">{m.text}</p>}
                  {m.card && m.card !== "handoff" && <div key={m.card + (lastIdx(m.card) === i)} className="fade-in-soft">{renderCard(m.card, lastIdx(m.card) === i)}</div>}</div>}</AutoHeight></div></div>)}
        </div>
      </div>
      <div className={cn("flex w-full flex-wrap items-center gap-1.5 px-3 pt-2", big && "mx-auto max-w-3xl")}>
        <Button variant="outline" size="sm" className="rounded-full text-xs" onClick={() => start("new")}>Crear documentación C4</Button>
        <Button variant="outline" size="sm" className="rounded-full text-xs" onClick={() => { const d = systems.find(s => s.st === "drift"); if (d) start("drift", d.id); else { open(); me("¿Qué está desactualizado?"); ax("Todo está al día. Reviso tus repos cada noche.") } }}>¿Qué está desactualizado?</Button>
        <Popover><PopoverTrigger asChild><Button variant="ghost" size="sm" className="ml-auto h-8 gap-1.5 rounded-full px-2.5 text-xs text-muted-foreground" aria-label="Modelo y gasto"><Settings2 />{model} · ${cap}</Button></PopoverTrigger>
          <PopoverContent align="end" side="top" className="grid w-72 gap-3">
            <div className="grid gap-1.5"><Label>Modelo</Label><ToggleGroup type="single" variant="outline" value={model} onValueChange={v => v && setModel(v)}>{["Claude", "Gemini", "OpenAI"].map(m => <ToggleGroupItem key={m} value={m} className="flex-1">{m}</ToggleGroupItem>)}</ToggleGroup></div>
            <div className="grid gap-1.5"><Label>Tope de gasto por trabajo</Label><ToggleGroup type="single" variant="outline" value={cap} onValueChange={v => v && setCap(v)}>{["2", "5", "10"].map(c => <ToggleGroupItem key={c} value={c} className="flex-1">${c}</ToggleGroupItem>)}</ToggleGroup></div>
          </PopoverContent></Popover>
      </div>
      <form className={cn("w-full p-3", big && "mx-auto max-w-3xl pb-6")} onSubmit={e => { e.preventDefault(); send() }}>
        <div className="flex items-center gap-1.5 rounded-xl border bg-background p-1.5 focus-within:border-primary">
          <Button asChild variant="ghost" size="icon" aria-label="Adjuntar .zip"><label className="cursor-pointer"><Paperclip /><input type="file" accept=".zip" hidden onChange={e => { if (e.target.files?.[0]) start("new"); e.target.value = "" }} /></label></Button>
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Pídele algo a Axel" aria-label="Mensaje" className="h-9 flex-1 bg-transparent text-[15px] outline-none" />
          <Button size="icon" aria-label="Enviar"><ArrowUp /></Button>
        </div>
      </form>
    </div>)

  /* ---------- login ---------- */
  if (!logged) return (
    <main className="grid min-h-svh place-items-center p-6">
      <Card className="w-full max-w-sm border-0 shadow-none sm:border sm:shadow-sm">
        <CardHeader><Cube size={40} className="mb-5 ml-1" /><CardTitle className="text-3xl tracking-tight">Axel</CardTitle><CardDescription>Tu documentación de arquitectura, al día.</CardDescription></CardHeader>
        <CardContent><form className="grid gap-3" onSubmit={e => { e.preventDefault(); setLogged(true) }}>
          <Button type="button" variant="secondary" size="lg" onClick={() => setLogged(true)}>Continuar con SSO corporativo</Button>
          <div className="flex items-center gap-3 text-xs text-muted-foreground"><Separator className="flex-1" />o<Separator className="flex-1" /></div>
          <Label htmlFor="em" className="sr-only">Correo</Label><Input id="em" type="email" autoComplete="username" defaultValue="laura.mendez@empresa.com" className="h-11" />
          <Button size="lg">Continuar</Button>
          <p className="text-center text-xs text-muted-foreground">Simulación · arquitecta de soluciones</p>
        </form></CardContent>
      </Card>
    </main>)

  /* ---------- workspace ---------- */
  const dueSoon = jobs.filter(j => /jue|vie|lun/.test(j.due)).length
  const dj = detail?.t === "job" ? jobOf(detail.id) : undefined, ds = detail?.t === "sys" ? sysOf(detail.id) : undefined
  const needFor = (j?: string, sid?: string) => needs.find(n => (j && n.job === j) || (sid && n.sys === sid))
  return (
    <TooltipProvider delayDuration={200}>
      <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[64px_minmax(0,1fr)]">
        <nav aria-label="Dominios" className="sticky top-0 hidden h-svh flex-col items-center gap-1.5 border-r py-4 lg:flex">
          <Cube size={24} mood="still" className="mb-5 mt-1" />
          {[["Arquitectura", LayoutGrid, true], ["Ingeniería · pronto", Code2, false], ["DevSecOps · pronto", ShieldCheck, false]].map(([l, I, on]) => { const Icon = I as typeof Code2; return (
            <Tooltip key={l as string}><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label={l as string} className={cn("size-11 rounded-xl", on ? "bg-accent text-accent-foreground hover:bg-accent" : "text-muted-foreground")} onClick={() => !on && toast("Ingeniería y DevSecOps llegan pronto")}><Icon /></Button></TooltipTrigger><TooltipContent side="right">{l as string}</TooltipContent></Tooltip>) })}
          <Tooltip><TooltipTrigger asChild><button className="mt-auto rounded-full" aria-label="Cerrar sesión" onClick={() => setLogged(false)}><Avatar><AvatarFallback className="text-xs font-semibold">LM</AvatarFallback></Avatar></button></TooltipTrigger><TooltipContent side="right">Cerrar sesión</TooltipContent></Tooltip>
        </nav>

        <main className="mx-auto w-full max-w-[920px] px-5 pb-32 pt-10 sm:px-8 sm:pt-14">
          <p className="mb-1.5 text-sm text-muted-foreground">Lunes 7 de diciembre · Arquitectura de soluciones</p>
          <h1 className="text-[clamp(28px,3.4vw,36px)] font-bold leading-[1.1] tracking-tight">Buenos días, Laura.</h1>

          <div className="mt-6 flex gap-3.5 rounded-2xl bg-accent/60 p-4 sm:p-5">
            <Cube size={30} mood={mood} className="mt-1 hidden sm:inline-block" />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-relaxed">{needs.length
                ? <>{mig && !mig.sent && <>El <b>comité es el jueves</b> y a la migración le faltan {mig.obs!.filter(o => !o.done).length} observaciones. </>}{sec?.stage === 0 && <>Seguridad pidió un C2 nuevo. </>}{systems.some(s => s.st === "drift") && <><b>Pagos Core cambió</b> desde su último C4. </>}{onbn && !onbn.ready ? <>Mientras tanto, dibujo el C2 de Notificaciones.</> : onbn?.ready ? <>Terminé Notificaciones.</> : null}</>
                : <>Todo al día. Reviso tus repos cada noche y te aviso si algo cambia.</>}</p>
              <div className="mt-3 flex flex-wrap gap-1.5 text-xs">{[`${jobs.length} en curso`, `${dueSoon} vencen esta semana`, `${systems.filter(s => s.st === "drift").length} desactualizados`, `${past.length} entregados`].map(t => <span key={t} className="rounded-full bg-background/80 px-2.5 py-1 font-medium transition-all duration-500">{t}</span>)}</div>
            </div>
          </div>

          <Section title="Te necesita hoy" right={needs.length ? `${needs.length} pendientes` : undefined}>
            <AutoHeight>{needs.length ? needs.map((n, i) => <div key={n.id} className="fade-in-soft flex items-center gap-3.5 border-b py-3.5 last:border-b-0">
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full [&_svg]:size-4", n.urgent ? "bg-destructive/10 text-destructive" : "bg-accent text-accent-foreground")}>{n.icon}</span>
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{n.title}</p><p className="text-[13px] text-muted-foreground">{n.sub}</p></div>
              <Button size="sm" variant={i === 0 ? "default" : "secondary"} onClick={n.go}>{n.cta}</Button></div>)
              : <p className="fade-in-soft rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">Nada pendiente. Axel sigue vigilando tus sistemas.</p>}</AutoHeight>
          </Section>

          <Section title="En curso" right="toca uno para ver su recorrido">
            <AutoHeight><div className="grid gap-2">{jobs.map(j => { const s = sysOf(j.sys); return (
              <button key={j.id} onClick={() => setDetail({ t: "job", id: j.id })} className="fade-in-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-xl border p-3.5 text-left transition-colors duration-300 hover:bg-muted/50 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                <span className="min-w-0"><span className="block truncate text-sm font-semibold">{j.title}</span><span className="block truncate text-[13px] text-muted-foreground">{j.by} · {j.role} · {s.name}</span></span>
                <span className="col-span-2 row-start-2 flex items-center gap-2.5 sm:col-span-1 sm:col-start-2 sm:row-start-1"><Track stage={j.stage} />
                  <span className="whitespace-nowrap text-xs font-medium">{j.id === "onbn" && !j.ready ? <span className="inline-flex items-center gap-1.5 text-primary"><Cube size={12} mood="busy" />Axel dibujando · {j.prog}%</span> : j.ready ? "Por revisar" : j.sent && j.stage === 5 ? "En comité" : STAGES[j.stage]}</span></span>
                <span className="col-start-2 row-start-1 flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground sm:col-start-3"><Clock className="size-3" />{j.due}<ChevronRight className="size-4" /></span>
              </button>) })}</div></AutoHeight>
          </Section>

          <Section title="Tus sistemas" right={`${systems.length} en tu portafolio`}>
            <div className="overflow-hidden rounded-xl border">
              <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_110px_120px] gap-4 border-b bg-muted/40 px-3.5 py-2 text-xs font-medium text-muted-foreground sm:grid"><span>Sistema</span><span>Documentación</span><span>Actualizada</span><span>Estado</span></div>
              {systems.map(s => <button key={s.id} onClick={() => setDetail({ t: "sys", id: s.id })} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 border-b px-3.5 py-3 text-left transition-colors duration-300 last:border-b-0 hover:bg-muted/40 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_110px_120px]">
                <span className="min-w-0"><span className="block truncate text-sm font-semibold">{s.name}</span><span className="block truncate text-xs text-muted-foreground">{s.owner}</span></span>
                <span className="col-span-2 row-start-2 flex flex-wrap items-center gap-1 sm:col-span-1 sm:row-start-auto">{s.docs.length ? s.docs.map(x => <Badge key={x} variant="outline" className="font-mono text-[11px]">{x}</Badge>) : <span className="text-xs text-muted-foreground">—</span>}{s.v > 0 && <span className="text-xs text-muted-foreground">v{s.v}</span>}</span>
                <span className="hidden whitespace-nowrap text-xs text-muted-foreground sm:block">{s.ago}</span>
                <span className="col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto"><Badge className={cn("transition-colors duration-500", STATUS[s.st][1])}>{STATUS[s.st][0]}</Badge></span>
              </button>)}
            </div>
          </Section>

          <Section title="Historial" right={`${past.length} entregados`}>
            <AutoHeight><div className="grid">{(showPast ? past : past.slice(0, 3)).map(p => <div key={p.title} className="fade-in-soft flex items-center gap-3 border-b py-3 text-sm last:border-b-0">
              <Check className="size-4 shrink-0 text-success" /><div className="min-w-0 flex-1"><p className="truncate font-medium">{p.title}</p><p className="truncate text-xs text-muted-foreground">{p.out} · {p.by}</p></div><span className="whitespace-nowrap text-xs text-muted-foreground">{p.when}</span></div>)}</div></AutoHeight>
            {past.length > 3 && <Button variant="link" size="sm" className="px-0" onClick={() => setShowPast(v => !v)}>{showPast ? "Ver menos" : `Ver los ${past.length}`}</Button>}
          </Section>
          <p className="mt-8 text-xs text-muted-foreground">Simulación con datos de ejemplo · <Button variant="link" size="sm" className="h-auto px-0 text-xs" onClick={() => location.reload()}>Reiniciar</Button></p>
        </main>
      </div>

      {/* detail */}
      <Sheet open={!!detail} onOpenChange={o => !o && setDetail(null)}>
        <SheetContent className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md">
          {dj && (() => { const j = dj, s = sysOf(j.sys), need = needFor(j.id); return <>
            <div className="border-b p-5 pr-12"><SheetTitle className="text-lg">{j.title}</SheetTitle><SheetDescription>{s.name} · {j.due}</SheetDescription></div>
            <div className="grid gap-6 p-5">
              <div className="flex gap-3"><Avatar><AvatarFallback className="text-xs">{initials(j.by)}</AvatarFallback></Avatar><div className="text-sm"><p><b>{j.by}</b> · {j.role}</p><p className="text-muted-foreground">«{j.why}»</p></div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Recorrido</p>
                <ol>{STAGES.map((st, i) => <li key={st} className="relative flex items-center gap-3 py-1.5 text-sm">
                  {i < STAGES.length - 1 && <span className={cn("absolute left-[9px] top-[22px] h-[calc(100%-10px)] w-0.5 transition-colors duration-700", i < j.stage ? "bg-primary" : "bg-muted")} />}
                  <span className={cn("relative z-10 grid size-5 place-items-center rounded-full border-2 transition-colors duration-700", i < j.stage ? "border-primary bg-primary text-white" : i === j.stage ? "border-primary bg-background" : "border-muted bg-background")}>{i < j.stage ? <Check className="size-3" strokeWidth={3} /> : i === j.stage && <CircleDot className="size-3 text-primary" />}</span>
                  <span className={cn(i > j.stage && "text-muted-foreground", i === j.stage && "font-semibold")}>{st}{i === 5 && j.stage <= 5 && !j.obs && <span className="font-normal text-muted-foreground"> · no aplica</span>}</span>
                  {AXEL_STAGES.includes(i) && <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"><Cube size={11} mood="still" />lo hace Axel</span>}</li>)}</ol></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Entregables</p><div className="flex flex-wrap gap-1.5">{j.dels.map(x => <Badge key={x} variant="outline" className="font-mono">{x}</Badge>)}</div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Actividad</p><ul className="grid gap-2 text-[13px]">{j.log.map((l, i) => <li key={i} className="flex gap-2"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />{l}</li>)}</ul></div>
              {need ? <Button onClick={need.go}>{need.cta} con Axel</Button> : <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">{j.id === "onbn" && !j.ready ? "Axel está dibujando. Te avisa al terminar." : j.stage === 1 ? "Continúa en el chat de Axel." : "Esperando a otras personas. Axel te avisa si algo cambia."}</p>}
            </div></> })()}
          {ds && (() => { const s = ds, need = needFor(undefined, s.id), pend = jobs.find(j => j.sys === s.id); return <>
            <div className="border-b p-5 pr-12"><SheetTitle className="text-lg">{s.name}</SheetTitle><SheetDescription>{s.owner} · fuente: {s.src}</SheetDescription></div>
            <div className="grid gap-6 p-5">
              <div className="flex items-center gap-2"><Badge className={STATUS[s.st][1]}>{STATUS[s.st][0]}</Badge><span className="text-xs text-muted-foreground">{s.v ? `C4 v${s.v} · ${s.ago}` : "Sin documentación"}</span></div>
              {s.docs.some(x => !isDoc(x)) && <div className="overflow-hidden rounded-md border"><Diagram k={s.docs.includes("C2") ? "C2" : "C1"} sys={s} /></div>}
              {s.changes && <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Cambios en el código desde v{s.v}</p><ul className="grid gap-1.5 text-sm">{s.changes.map(([op, t]) => <li key={t} className="flex gap-2"><span className="font-mono font-bold text-amber-700">{op}</span>{t}</li>)}</ul></div>}
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Documentación</p><div className="flex flex-wrap gap-1.5">{s.docs.length ? s.docs.map(x => <Badge key={x} variant="outline" className="font-mono">{x}</Badge>) : <span className="text-sm text-muted-foreground">Ninguna todavía</span>}</div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Decisiones (ADR)</p><p className="text-sm">{s.adrs.length ? s.adrs.join(", ") : "Ninguna registrada"}</p></div>
              {pend && <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Trabajo abierto</p><button className="w-full rounded-lg border p-3 text-left text-sm transition-colors hover:bg-muted/50" onClick={() => setDetail({ t: "job", id: pend.id })}>{pend.title} <span className="text-muted-foreground">· {STAGES[pend.stage]}</span></button></div>}
              {need ? <Button onClick={need.go}>Actualizar con Axel</Button> : s.docs.length ? <Button variant="secondary" onClick={() => toast("Descarga simulada")}><Download />Descargar documentación</Button> : null}
            </div></> })()}
        </SheetContent>
      </Sheet>

      {/* Axel */}
      <section role="dialog" aria-label="Axel" aria-hidden={!sheet} inert={!sheet} style={{ viewTransitionName: "axel-panel" }}
        className={cn("fixed z-30 flex origin-bottom-right flex-col overflow-hidden bg-background transition-[opacity,transform,translate,scale] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
          big ? "inset-0 lg:left-16 lg:border-l" : "bottom-24 right-4 h-[min(680px,calc(100svh-8rem))] w-[min(420px,calc(100vw-2rem))] rounded-2xl border shadow-2xl",
          sheet ? "scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-[.97] opacity-0 duration-300")}>{chat}</section>
      <div className={cn("fixed bottom-4 right-4 z-30 flex items-center gap-2", big && sheet && "hidden")}>
        {!sheet && needs.length > 0 && <button onClick={open} className="animate-in fade-in slide-in-from-right-3 rounded-full rounded-br-sm border bg-background px-3 py-1.5 text-xs font-semibold shadow-md duration-500">{needs.length === 1 ? "1 cosa te espera" : `${needs.length} cosas te esperan`}</button>}
        <button onClick={() => setSheet(o => !o)} aria-label={sheet ? "Minimizar Axel" : "Abrir Axel"} aria-expanded={sheet}
          className="relative grid size-16 place-items-center rounded-2xl bg-background shadow-lg ring-1 ring-border transition-[translate,box-shadow,scale] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-xl active:scale-95">
          <Cube size={30} mood={mood} />
          {needs.length > 0 && !sheet && <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full border-2 border-background bg-primary text-[10px] font-bold text-white">{needs.length}</span>}
        </button>
      </div>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-[min(1000px,calc(100vw-2rem))] sm:max-w-[min(1000px,calc(100vw-2rem))]">
          <DialogTitle>{tab} · {ctx ? sysOf(ctx.sys).name : ""}</DialogTitle><DialogDescription className="sr-only">Vista ampliada del diagrama</DialogDescription>
          {ctx && <div className="overflow-hidden rounded-md border"><Diagram k={tab} sys={shown(sysOf(ctx.sys))} /></div>}
        </DialogContent>
      </Dialog>
      <Toaster position="bottom-center" />
    </TooltipProvider>)
}
