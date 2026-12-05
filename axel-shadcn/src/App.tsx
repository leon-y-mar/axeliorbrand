import { useEffect, useRef, useState, type ReactNode } from "react"
import { flushSync } from "react-dom"
import { Toaster, toast } from "sonner"
import {
  ArrowUp, Check, Code2, LayoutGrid, Paperclip, Settings2, ShieldCheck, Download, Minus, Maximize2, Minimize2, X, RotateCcw, Expand, Pencil,
  CalendarClock, GitCompareArrows, MessageSquareText, Inbox, ChevronRight, FileText, Clock, CircleDot, ArrowRight, Component, ArrowLeft, Sparkles,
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
import { Group, GroupItem, GroupButton } from "@/components/ui/group"
import { Cube } from "@/components/cube"
import SystemDocs from "@/SystemDocs"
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
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f ? "url(#ax)" : "var(--card)"}" stroke="${f ? "none" : "var(--border)"}" stroke-width="1.5"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 - (s ? 2 : -4)}" text-anchor="middle" font-size="12" font-weight="600" fill="${f ? "#fff" : "var(--foreground)"}">${t}</text>` +
    (s ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="10" fill="${f ? "#ffffffcc" : "var(--muted-foreground)"}">${s}</text>` : "")
  const ln = (a: number, b: number, c: number, d: number) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(--muted-foreground)" stroke-width="1.3" marker-end="url(#ar)"/>`
  let g = ""
  if (k === "C1") g = bx(30, 120, 110, 60, "Cliente", "Persona") + bx(215, 105, 140, 90, sys.name, "En alcance", true) + bx(420, 50, 110, 54, sys.cont[sys.cont.length - 1][0], "Externo") + bx(420, 196, 110, 54, "Okta", "Identidad") + ln(140, 150, 213, 150) + ln(355, 135, 418, 82) + ln(355, 170, 418, 222)
  else if (k === "C2") {
    const cs = sys.cont, w = Math.min(120, (W - 60) / cs.length - 10)
    g = `<rect x="16" y="70" width="${W - 32}" height="200" rx="12" fill="none" stroke="var(--brand)" stroke-dasharray="5 4"/>` + bx(W / 2 - 55, 10, 110, 40, "Cliente", "Persona") +
      cs.map((c, i) => { const x = 30 + i * (w + 10); return bx(x, 150, w, 64, c[0], c[1], i === 1) + ln(W / 2, 52, x + w / 2, 148) }).join("")
  } else if (k === "C3") g = ["Controller", "Servicio", "Validador", "Repositorio"].map((t, i) => bx(40 + (i % 2) * 260, 40 + Math.floor(i / 2) * 130, 220, 70, t, sys.cont[0][0], i === 1)).join("") + ln(260, 75, 298, 75) + ln(410, 110, 410, 168) + ln(150, 110, 150, 168)
  else if (k === "BPMN") g = `<circle cx="40" cy="150" r="12" fill="none" stroke="var(--success)" stroke-width="2.5"/>` + ["Recibir", "Validar", "Registrar", "Notificar"].map((t, i) => bx(72 + i * 115, 122, 96, 56, t, "", i === 2) + ln(i ? 72 + i * 115 - 19 : 52, 150, 72 + i * 115 - 2, 150)).join("") + `<circle cx="${72 + 4 * 115 + 6}" cy="150" r="12" fill="none" stroke="var(--destructive)" stroke-width="4"/>`
  else g = `<rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="12" fill="var(--muted)"/><text x="36" y="44" font-size="11" fill="var(--muted-foreground)">AWS · EKS</text>` + sys.cont.slice(0, 4).map((c, i) => bx(50 + (i % 2) * 240, 70 + Math.floor(i / 2) * 100, 200, 60, c[0], c[1], i === 1)).join("")
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${k} de ${sys.name}`} className="block h-auto w-full bg-muted/50"
    dangerouslySetInnerHTML={{ __html: `<defs><linearGradient id="ax" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A3FD6"/><stop offset=".55" stop-color="#9D44B5"/><stop offset="1" stop-color="#E0479E"/></linearGradient><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted-foreground)"/></marker></defs><style>text{font-family:Geist,Inter,sans-serif}</style>${g}` }} />
}
function DocPreview({ k, name }: { k: string; name: string }) {
  return <div className="grid aspect-[56/30] w-full place-items-center bg-muted/50"><div className="grid w-[38%] gap-1.5 rounded-sm bg-background p-3 shadow-sm">
    <p className="text-[9px] font-bold text-brand">{k}</p><p className="text-[8px] font-semibold">{name}</p>
    {[100, 92, 96, 70, 88, 60].map((w, i) => <span key={i} className="h-1 rounded-full bg-muted" style={{ width: w + "%" }} />)}</div></div>
}
function AutoHeight({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null), [h, setH] = useState<number | "auto">("auto")
  useEffect(() => { const el = inner.current; if (!el) return; const ro = new ResizeObserver(() => setH(el.offsetHeight)); ro.observe(el); return () => ro.disconnect() }, [])
  return <div className="-m-[3px] overflow-hidden p-[3px] transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none" style={{ height: h === "auto" ? h : h + 6 }}><div ref={inner} className="flow-root">{children}</div></div>
}
const STATUS: Record<Sys["st"], [string, "ok" | "warn" | "quiet" | "brand"]> = { ok: ["Al día", "ok"], drift: ["Desactualizado", "warn"], none: ["Sin documentar", "quiet"], review: ["En revisión", "brand"] }
const initials = (n: string) => n.split(" ").map(w => w[0]).slice(0, 2).join("")

function Track({ stage }: { stage: number }) {
  return <span className="flex items-center gap-1" aria-label={`Etapa ${stage + 1} de ${STAGES.length}: ${STAGES[stage]}`}>
    {STAGES.map((s, i) => <span key={s} className={cn("h-1.5 rounded-full transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]", i < stage ? "w-3 bg-foreground/80" : i === stage ? "w-6 axel-fill" : "w-3 bg-foreground/10")} />)}
  </span>
}
function Section({ title, right, children }: { title: string; right?: string; children: ReactNode }) {
  return <section className="mt-10"><div className="mb-3 flex items-baseline justify-between px-1"><h2 className="text-[17px] font-semibold">{title}</h2>{right && <span className="text-[13px] text-muted-foreground">{right}</span>}</div>{children}</section>
}

/* ================= app ================= */
export default function App() {
  const [logged, setLogged] = useState(false)
  const [view, setView] = useState<"home" | "ui">(location.hash === "#sistema" ? "ui" : "home")
  const go = (v: "home" | "ui") => { morph(() => setView(v)); history.replaceState(null, "", v === "ui" ? "#sistema" : "#"); scrollTo({ top: 0 }) }
  const [systems, setSystems] = useState(SYSTEMS)
  const [jobs, setJobs] = useState(JOBS)
  const [past, setPast] = useState(PAST)
  const [detail, setDetail] = useState<{ t: "job" | "sys" | "past"; id: string } | null>(null)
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

  useEffect(() => { const h = () => setView(location.hash === "#sistema" ? "ui" : "home"); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h) }, [])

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
  if (mig && !mig.sent) needs.push({ id: "adr", job: "mig", icon: <CalendarClock />, title: "Comité · Migración de Pagos", sub: `jue 10 · ${mig.obs!.filter(o => !o.done).length} obs.`, cta: "Preparar", go: () => start("adr"), urgent: true })
  if (sec && sec.stage === 0) needs.push({ id: "sec", job: "sec", icon: <Inbox />, title: "Pedido de Seguridad · Portal Clientes", sub: "vie 11", cta: "Documentar", go: () => start("req") })
  if (aud && aud.stage === 4) needs.push({ id: "aud", job: "aud", icon: <MessageSquareText />, title: "Comentarios del tech lead · Conciliación", sub: `lun 14 · ${aud.comments!.filter(c => !c.done).length} com.`, cta: "Revisar", go: () => start("review") })
  systems.filter(s => s.st === "drift").forEach(s => needs.push({ id: "drift-" + s.id, sys: s.id, icon: <GitCompareArrows />, title: `${s.name} cambió en el código`, sub: `${s.changes?.length ?? 0} cambios`, cta: "Actualizar", go: () => start("drift", s.id) }))
  if (onbn?.ready) needs.push({ id: "notif", job: "onbn", icon: <Check />, title: "Revisar C2 y C3 · Notificaciones", sub: "listo", cta: "Revisar", go: () => start("notif") })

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
    if (/pendiente|hoy|resumen/.test(t)) return ax(needs.length ? `Tienes ${needs.length}: ${needs.map(n => n.title).join("; ")}.` : "Nada urgente hoy.")
    ax("Puedo documentar un sistema, actualizar lo desactualizado, aplicar comentarios o preparar un comité. ¿Qué hacemos?")
  }

  /* ---------- chat cards ---------- */
  const lastIdx = (k: CardKind) => msgs.map(m => m.card).lastIndexOf(k)
  const box = "mt-1 rounded-[var(--r-card)] bg-card p-3.5 shadow-[var(--lift)]"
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
          {DELIV.map(([d, l]) => <Tooltip key={d}><TooltipTrigger asChild><ToggleGroupItem value={d} aria-label={`${d}: ${l}`} className="!rounded-full border-0 !border-l-0 bg-card px-3.5 font-mono text-[12.5px] font-medium shadow-none ring-1 ring-border ring-inset aria-pressed:bg-brand-soft aria-pressed:text-brand-ink aria-pressed:ring-brand/50">{d}</ToggleGroupItem></TooltipTrigger><TooltipContent>{l}</TooltipContent></Tooltip>)}
        </ToggleGroup>
        <div className="mt-3 flex items-center gap-2 rounded-[var(--r-inner)] bg-muted px-3 py-2 text-xs"><Code2 className="size-3.5 shrink-0 text-brand" /><span className="flex-1"><b>{s.src}</b> · rama main · del catálogo</span>
          <Button asChild variant="link" size="sm" className="h-auto p-0 text-xs"><label className="cursor-pointer">Usar un .zip<input type="file" accept=".zip" hidden onChange={e => { if (e.target.files?.[0]) toast(`Usaré ${e.target.files[0].name}`) }} /></label></Button></div>
        <Button variant="brand" className="mt-3" disabled={!ctx.dels.length || busy} onClick={generate}><Sparkles />Generar · {ctx.dels.length}</Button>
      </div>) }
    if (k === "run") return (
      <div className={cn(box, busy && "ai-edge shadow-none")}><ul className="grid gap-2 text-sm">{runItems.current.map((t, i) => <li key={t} className="flex items-center gap-2">
        <span className={cn("grid size-4 place-items-center rounded-full transition-colors duration-300", i < prog ? "bg-success text-white" : i === prog ? "animate-spin border-2 border-brand-soft border-t-brand" : "bg-muted")}>{i < prog && <Check className="size-2.5" strokeWidth={4} />}</span>{t}</li>)}</ul>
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
        <Tabs value={tab} onValueChange={v => { setTab(v); setEditing(false) }} className="mb-2"><TabsList className="h-auto flex-wrap font-mono text-[12.5px]">{all.map(d => <TabsTrigger key={d} value={d} className="gap-1.5">{dot(d)}{d}</TabsTrigger>)}</TabsList></Tabs>
        <div className={cn("relative overflow-hidden rounded-[var(--r-inner)] ring-1 ring-border", it.busy && "ai-edge ring-0")}>
          {it.busy ? <Skeleton className="aspect-[56/30] w-full rounded-none" /> : <div key={tab + it.v} className="fade-in-soft">{isDoc(tab) ? <DocPreview k={tab} name={s.name} /> : <Diagram k={tab} sys={shown(s)} />}</div>}
          {!isDoc(tab) && !it.busy && <Button variant="outline" size="icon" className="glass absolute right-2 top-2 size-8 shadow-[var(--lift)] ring-0" aria-label="Ampliar diagrama" onClick={() => setZoom(true)}><Expand /></Button>}
          {it.st !== "pending" && !it.busy && <Badge variant={it.st === "ok" ? "ok" : "quiet"} className={cn("fade-in-soft glass absolute left-2 top-2 shadow-[var(--lift)]", it.st === "no" && "text-destructive")}>{it.st === "ok" ? "Aprobado" : "Rechazado"}</Badge>}
        </div>
        {!ctx.done && <div className="mt-2.5 flex items-center gap-1">
          {acts.map(([l, I, f, c, on]) => <Tooltip key={l}><TooltipTrigger asChild><Button variant="outline" size="icon" aria-label={`${l} ${tab}`} aria-pressed={on} disabled={it.busy} className={cn("size-9", c, on && "bg-secondary ring-foreground/20")} onClick={f}><I /></Button></TooltipTrigger><TooltipContent>{l} {tab}</TooltipContent></Tooltip>)}
          <span className="ml-auto text-xs tabular-nums text-muted-foreground">{tab} · v{it.v}</span>
        </div>}
        <AutoHeight>{it.busy ? <p className="fade-in-soft mt-2 text-xs text-muted-foreground">Aplicando cambio en {tab}…</p> : it.note && <p key={it.v} className="fade-in-soft mt-2 flex gap-1.5 rounded-[var(--r-inner)] bg-brand-soft px-3 py-2 text-xs text-brand-ink"><Pencil className="mt-0.5 size-3 shrink-0 text-brand" /><span><b>v{it.v}:</b> {it.note}</span></p>}</AutoHeight>
        <AutoHeight>{editing && !ctx.done && <form className="fade-in-soft mt-2 flex gap-1.5" onSubmit={e => { e.preventDefault(); if (!edit.trim()) return; rework(tab, edit.trim()); setEdit(""); setEditing(false) }}>
          <Input autoFocus value={edit} onChange={e => setEdit(e.target.value)} placeholder={`¿Qué cambio en ${tab}?`} aria-label={`Cambio para ${tab}`} className="h-9 rounded-full" />
          <Button size="icon" className="size-9 shrink-0" aria-label="Aplicar cambio"><ArrowUp /></Button></form>}</AutoHeight>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">{ctx.done ? <span className="inline-flex items-center gap-1 text-success"><Check className="size-3.5" />Hecho</span> : `${okN} de ${all.length} aprobados`}</span>
          <div className="flex gap-1.5"><Button size="sm" variant="secondary" disabled={!okN} onClick={() => toast(`Descarga simulada · ${okN} archivos`)}><Download />Aprobados</Button>
            {!ctx.done && <Button size="sm" disabled={!decided || !okN} onClick={finish}>{cta}<ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" /></Button>}</div>
        </div>
      </div>) }
    if (k === "drift" && ctx && s) return s.changes && !ctx.gen ? (
      <div className={box}>
        <ul className="grid gap-2 text-sm">{s.changes.map(([op, t]) => <li key={t} className="flex items-center gap-2.5"><span className={cn("grid size-5 place-items-center rounded-md font-mono text-xs font-bold", op === "+" ? "bg-success/12 text-success" : "bg-warn/15 text-warn-ink")}>{op}</span>{t}</li>)}</ul>
        <p className="mt-3 text-xs text-muted-foreground">Afecta a C2 y Despliegue. C1 y BPMN siguen vigentes.</p>
        <div className="mt-3 flex gap-2"><Button variant="brand" disabled={busy} onClick={generate}><Sparkles />Actualizar a v{s.v + 1}</Button><Button variant="secondary" onClick={() => { me("Más tarde"); patchSys(s.id, { st: "review" }); ax("Lo dejo marcado para revisar. Te lo recuerdo el viernes.") }}>Más tarde</Button></div>
      </div>) : <Past>Cambios revisados</Past>
    if (k === "review") { const j = jobOf("aud"); if (!j) return <Past>Entregado a Auditoría</Past>; const doneAll = j.comments!.every(c => c.done); return (
      <div className={box}>
        <div className="grid gap-2.5">{j.comments!.map((c, i) => <div key={i} className="rounded-[var(--r-inner)] bg-secondary p-3 text-[13px]">
          <p className="flex gap-2"><Avatar className="size-5"><AvatarFallback className="text-[9px]">DP</AvatarFallback></Avatar><span className="flex-1">{c.text}</span></p>
          <AutoHeight>{c.done ? <p className="fade-in-soft mt-2 flex items-center gap-1.5 text-xs text-success"><Check className="size-3.5" />{c.fix}</p>
            : <Button size="sm" variant="outline" className="mt-2" disabled={c.busy} onClick={() => resolve("aud", "comments", i)}>{c.busy ? "Aplicando…" : "Aplicar con Axel"}</Button>}</AutoHeight></div>)}</div>
        <Button className="mt-3" disabled={!doneAll} onClick={() => { me("Marcar como validado"); patchSys("conc", { v: 3, ago: "hoy", st: "ok", cont: [["Worker", "Python"], ["Eventos", "Kafka"], ["Reintentos", "SQS"], ["Réplica", "PostgreSQL"]] }); patchJob("aud", { stage: 6 }); ax("Validado y entregado a Carla (Auditoría), con el historial de cambios como evidencia.", "handoff"); setTimeout(() => archive("aud", "C1 + C2 v3 · entregado a Auditoría"), 2200) }}>Validado · entregar a Auditoría</Button>
      </div>) }
    if (k === "adr") { const j = jobOf("mig"); if (!j) return <Past>Decisión registrada</Past>; const left = j.obs!.filter(o => !o.done).length; return (
      <div className={box}>
        <div className="flex items-center gap-2"><FileText className="size-4 shrink-0 text-brand" /><p className="flex-1 text-sm font-semibold">ADR-0019 · Migrar Pagos Core a AWS</p><Badge variant={j.stage === 6 ? "ok" : "brand"}>{j.stage === 6 ? "Aceptado" : j.sent ? "En comité" : "Propuesto"}</Badge></div>
        <dl className="mt-2.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[13px]">
          <dt className="text-muted-foreground">Contexto</dt><dd>El datacenter vence en 2027 y Pagos escala mal en picos.</dd>
          <dt className="text-muted-foreground">Decisión</dt><dd>Migrar a EKS + RDS por fases, empezando por API Pagos.</dd>
          <dt className="text-muted-foreground">Adjuntos</dt><dd className="flex flex-wrap gap-1">{j.dels.filter(d => !d.startsWith("ADR")).map(d => <Badge key={d} variant="code">{d}</Badge>)}</dd>
        </dl>
        <Separator className="my-3" />
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold"><ShieldCheck className="size-3.5 text-brand" />Gobernanza · {8 - left} de 8 principios cumplen</p>
        <div className="grid gap-2">{j.obs!.map((o, i) => <div key={i} className="rounded-[var(--r-inner)] bg-secondary p-3 text-[13px]"><p>{o.text}</p>
          <AutoHeight>{o.done ? <p className="fade-in-soft mt-1.5 flex items-center gap-1.5 text-xs text-success"><Check className="size-3.5" />{o.fix}</p>
            : <Button size="sm" variant="outline" className="mt-2" disabled={o.busy} onClick={() => resolve("mig", "obs", i)}>{o.busy ? "Resolviendo…" : "Resolver con Axel"}</Button>}</AutoHeight></div>)}</div>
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
      <div className="flex items-center gap-2.5 py-3 pl-4 pr-2">
        <Cube size={22} mood={mood} glow className="mx-1" /><div className="flex-1"><p className="text-sm font-semibold leading-tight">Axel</p><p className={cn("text-xs", busy ? "axel-text font-medium" : "text-muted-foreground")}>{status}</p></div>
        <Label className={cn("gap-2 text-xs", auto ? "text-brand-ink" : "text-muted-foreground")}>Piloto<Switch checked={auto} onCheckedChange={v => { setAuto(v); toast(v ? "Piloto activado: avanzo solo en pasos reversibles" : "Piloto desactivado") }} aria-label="Piloto automático" /></Label>
        <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label={big ? "Volver a ventana" : "Expandir Axel"} onClick={() => morph(() => setBig(b => !b))}>{big ? <Minimize2 /> : <Maximize2 />}</Button></TooltipTrigger><TooltipContent>{big ? "Volver a ventana" : "Pantalla completa"}</TooltipContent></Tooltip>
        <Button variant="ghost" size="icon" aria-label="Minimizar Axel" onClick={() => big ? morph(() => { setSheet(false); setBig(false) }) : setSheet(false)}><Minus /></Button>
      </div>
      <div ref={scRef} onWheel={() => { const el = scRef.current!; cancelAnimationFrame(raf.current); raf.current = 0; requestAnimationFrame(() => { pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60 }) }}
        className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-1 [scrollbar-gutter:stable]", big && "[&>*]:mx-auto [&>*]:w-full [&>*]:max-w-3xl")} aria-live="polite">
        {msgs.length === 0 && <div className="grid min-h-full content-center justify-items-center gap-2 text-center">
          <Cube size={48} mood={mood} glow className="mb-6" /><p className="text-xl font-medium leading-snug tracking-tight text-foreground/55">¿En qué te ayudo,<br /><span className="text-foreground">Laura?</span></p>
          <p className="max-w-[30ch] text-xs text-muted-foreground">{needs.length ? `Tienes ${needs.length} ${needs.length === 1 ? "pendiente" : "pendientes"}. Empieza por una:` : "Todo al día."}</p>
          {needs.length > 0 && <Group className="mt-3 w-full max-w-xs text-left">{needs.slice(0, 3).map(n => <GroupButton key={n.id} className="gap-2.5 px-3 py-2.5 text-xs" onClick={n.go}>
            <span className="min-w-0 flex-1"><b className="block">{n.cta}</b><span className="block truncate text-muted-foreground">{n.title}</span></span><ArrowRight className="reveal size-3.5 shrink-0 text-muted-foreground" /></GroupButton>)}</Group>}</div>}
        <div className="flex flex-col gap-4">
          {msgs.map((m, i) => m.who === "me"
            ? <div key={m.id} className="msg-in max-w-[85%] self-end rounded-[18px] rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">{m.text}</div>
            : <div key={m.id} className="msg-in flex gap-2.5 text-sm"><Cube size={16} mood="still" className="mx-0.5 mt-1" /><div className="min-w-0 flex-1"><AutoHeight>
                {m.typing ? <span className="typing" aria-label="Axel está escribiendo"><i /><i /><i /></span> : <div className="fade-in-soft">
                  {m.text && <p className="mb-1.5 leading-relaxed">{m.text}</p>}
                  {m.card && m.card !== "handoff" && <div key={m.card + (lastIdx(m.card) === i)} className="fade-in-soft">{renderCard(m.card, lastIdx(m.card) === i)}</div>}</div>}</AutoHeight></div></div>)}
        </div>
      </div>
      <form className={cn("w-full p-3 pt-1", big && "mx-auto max-w-3xl pb-6")} onSubmit={e => { e.preventDefault(); send() }}>
        <div className="rounded-[var(--r-card)] bg-card shadow-[var(--lift)] transition-shadow duration-300 focus-within:shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand)_45%,transparent),0_0_0_5px_color-mix(in_oklab,var(--brand)_10%,transparent)]">
          <div className="flex gap-1.5 overflow-x-auto p-2 pb-0 [scrollbar-width:none]">
            <Button type="button" variant="secondary" size="xs" className="h-7 px-3 text-xs" onClick={() => start("new")}>Crear documentación C4</Button>
            <Button type="button" variant="secondary" size="xs" className="h-7 px-3 text-xs" onClick={() => { const d = systems.find(s => s.st === "drift"); if (d) start("drift", d.id); else { open(); me("¿Qué está desactualizado?"); ax("Todo está al día. Reviso tus repos cada noche.") } }}>¿Qué está desactualizado?</Button>
            <Button type="button" variant="secondary" size="xs" className="h-7 px-3 text-xs" onClick={() => { open(); me("Resumen de hoy"); ax(needs.length ? `Tienes ${needs.length}: ${needs.map(n => n.title).join("; ")}.` : "Nada urgente hoy.") }}>Resumen de hoy</Button>
          </div>
          <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Pídele algo a Axel" aria-label="Mensaje" className="h-11 w-full bg-transparent px-3.5 text-[15px] outline-none placeholder:text-muted-foreground" />
          <div className="flex items-center gap-1 px-2 pb-2">
            <Button asChild variant="ghost" size="icon-sm" aria-label="Adjuntar .zip"><label className="cursor-pointer"><Paperclip /><input type="file" accept=".zip" hidden onChange={e => { if (e.target.files?.[0]) start("new"); e.target.value = "" }} /></label></Button>
            <Popover><PopoverTrigger asChild><Button type="button" variant="outline" size="sm" className="h-7 gap-1.5 px-2.5 text-xs text-muted-foreground" aria-label="Modelo y gasto"><Settings2 />{model} · ${cap}</Button></PopoverTrigger>
              <PopoverContent align="start" side="top" className="grid w-72 gap-3.5">
                <div className="grid gap-1.5"><Label>Modelo</Label><ToggleGroup type="single" variant="outline" value={model} onValueChange={v => v && setModel(v)}>{["Claude", "Gemini", "OpenAI"].map(m => <ToggleGroupItem key={m} value={m} className="flex-1">{m}</ToggleGroupItem>)}</ToggleGroup></div>
                <div className="grid gap-1.5"><Label>Tope de gasto por trabajo</Label><ToggleGroup type="single" variant="outline" value={cap} onValueChange={v => v && setCap(v)}>{["2", "5", "10"].map(c => <ToggleGroupItem key={c} value={c} className="flex-1">${c}</ToggleGroupItem>)}</ToggleGroup></div>
              </PopoverContent></Popover>
            <Button size="icon-sm" className="ml-auto" aria-label="Enviar" disabled={!draft.trim()}><ArrowUp /></Button>
          </div>
        </div>
      </form>
    </div>)

  if (view === "ui") return <TooltipProvider delayDuration={200}><SystemDocs onBack={() => go("home")} /><Toaster position="bottom-center" /></TooltipProvider>

  /* ---------- login ---------- */
  if (!logged) return (
    <main className="mesh grid min-h-svh place-items-center p-5">
      <div className="w-full max-w-sm">
        <Cube size={56} glow className="mb-10 ml-2" />
        <h1 className="text-[clamp(32px,8vw,40px)] font-semibold leading-[1.05] tracking-[-.035em]">Tu arquitectura,<br />documentada <span className="axel-text">sola.</span></h1>
        <p className="mt-3 text-[15px] text-muted-foreground">Axel lee tus repos, dibuja el C4 y lo mantiene al día.</p>
        <form className="mt-8 grid gap-2.5" onSubmit={e => { e.preventDefault(); setLogged(true) }}>
          <Button type="button" size="lg" onClick={() => setLogged(true)}>Continuar con SSO corporativo</Button>
          <Label htmlFor="em" className="sr-only">Correo</Label><Input id="em" type="email" autoComplete="username" defaultValue="laura.mendez@empresa.com" className="h-11 rounded-full px-5" />
          <Button size="lg" variant="outline">Continuar con correo</Button>
        </form>
        <p className="mt-8 text-center text-xs text-muted-foreground">Simulación · arquitecta de soluciones · <button className="underline underline-offset-4 hover:text-foreground" onClick={() => go("ui")}>Ver sistema UI</button></p>
      </div>
    </main>)

  /* ---------- workspace ---------- */
  const dueSoon = jobs.filter(j => /jue|vie|lun/.test(j.due)).length
  const dj = detail?.t === "job" ? jobOf(detail.id) : undefined, ds = detail?.t === "sys" ? sysOf(detail.id) : undefined
  const needFor = (j?: string, sid?: string) => needs.find(n => (j && n.job === j) || (sid && n.sys === sid))
  return (
    <TooltipProvider delayDuration={200}>
      <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[72px_minmax(0,1fr)]">
        <nav aria-label="Dominios" className="sticky top-0 hidden h-svh flex-col items-center gap-2 py-5 lg:flex">
          <Cube size={24} mood="still" className="mb-6 mt-1" />
          {[["Arquitectura", LayoutGrid, true], ["Ingeniería · pronto", Code2, false], ["DevSecOps · pronto", ShieldCheck, false]].map(([l, I, on]) => { const Icon = I as typeof Code2; return (
            <Tooltip key={l as string}><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label={l as string} className={cn("size-11 rounded-2xl", on ? "bg-card text-foreground shadow-[var(--lift)] hover:bg-card" : "text-muted-foreground")} onClick={() => !on && toast("Ingeniería y DevSecOps llegan pronto")}><Icon /></Button></TooltipTrigger><TooltipContent side="right">{l as string}</TooltipContent></Tooltip>) })}
          <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="Sistema UI" className="mt-auto size-11 rounded-2xl text-muted-foreground" onClick={() => go("ui")}><Component /></Button></TooltipTrigger><TooltipContent side="right">Sistema UI</TooltipContent></Tooltip>
          <Tooltip><TooltipTrigger asChild><button className="mt-1 rounded-full" aria-label="Cerrar sesión" onClick={() => setLogged(false)}><Avatar><AvatarFallback className="bg-card text-xs font-semibold shadow-[var(--lift)]">LM</AvatarFallback></Avatar></button></TooltipTrigger><TooltipContent side="right">Cerrar sesión</TooltipContent></Tooltip>
        </nav>

        <main className="mx-auto w-full max-w-[1120px] px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div><h1 className="text-[clamp(24px,2.6vw,30px)] font-semibold leading-tight tracking-[-.03em]">Buenos días, Laura</h1>
              <p className="text-sm text-muted-foreground">Lunes 7 de diciembre</p></div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => go("ui")} aria-label="Sistema UI"><Component /></Button>
              <button onClick={open} className="glass flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 text-xs font-medium shadow-[var(--lift)] transition-shadow hover:shadow-[var(--float)]">
                <Cube size={16} mood={mood} />{onbn && !onbn.ready ? <span className="axel-text">Axel dibujando Notificaciones · {onbn.prog}%</span> : busy ? <span className="axel-text">Axel trabajando…</span> : <span>Axel al día</span>}</button>
            </div>
          </div>

          {/* indicadores */}
          <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {(() => { const ok = systems.filter(s => s.st === "ok").length, pct = Math.round(ok / systems.length * 100), urgent = needs.filter(n => n.urgent).length
              const order: Sys["st"][] = ["ok", "review", "drift", "none"], col: Record<Sys["st"], string> = { ok: "bg-success", review: "bg-brand", drift: "bg-warn", none: "bg-foreground/15" }
              const tiles: [ReactNode, string, ReactNode, () => void][] = [
                [needs.length, "Acciones hoy", urgent ? <span className="text-destructive">{urgent} urgente</span> : "sin urgencias", () => document.getElementById("acciones")?.scrollIntoView({ behavior: "smooth" })],
                [dueSoon, "Vencen esta semana", `de ${jobs.length} en curso`, () => document.getElementById("encurso")?.scrollIntoView({ behavior: "smooth" })],
                [<>{pct}<span className="text-lg">%</span></>, "Sistemas al día", <span className="mt-1 flex h-1.5 overflow-hidden rounded-full">{order.map(st => { const n = systems.filter(s => s.st === st).length; return n ? <span key={st} className={cn(col[st], "transition-[width] duration-700")} style={{ width: n / systems.length * 100 + "%" }} title={`${STATUS[st][0]}: ${n}`} /> : null })}</span>, () => document.getElementById("sistemas")?.scrollIntoView({ behavior: "smooth" })],
                [past.length, "Entregados", past[0]?.when === "hoy" ? <span className="text-success">+{past.filter(p => p.when === "hoy").length} hoy</span> : `último ${past[0]?.when}`, () => setDetail({ t: "past", id: "" })]]
              return tiles.map(([n, l, sub, f]) => <button key={l} onClick={f} className="group/item rounded-[var(--r-card)] bg-card p-4 text-left shadow-[var(--lift)] outline-none transition-[box-shadow,scale] duration-300 hover:shadow-[var(--float)] focus-visible:ring-2 focus-visible:ring-brand/40 active:scale-[.99]">
                <p className="flex items-center justify-between text-[13px] text-muted-foreground">{l}<ArrowRight className="reveal size-3.5" /></p>
                <p className="mt-1 text-[32px] font-semibold leading-none tabular-nums tracking-[-.03em]">{n}</p>
                <div className="mt-2 text-xs text-muted-foreground">{sub}</div></button>) })()}
          </div>

          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <section id="acciones" className="scroll-mt-6">
              <h2 className="mb-3 px-1 text-[15px] font-semibold">Acciones</h2>
              <AutoHeight>{needs.length ? <Group>{needs.map((n, i) => <GroupItem key={n.id} className="fade-in-soft gap-3 py-3">
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full [&_svg]:size-4", n.urgent ? "bg-destructive/10 text-destructive" : n.id === "notif" ? "bg-brand-soft text-brand-ink" : "bg-secondary text-foreground/70")}>{n.icon}</span>
                <p className="min-w-0 flex-1 text-sm font-medium leading-snug sm:truncate">{n.title}<span className="block text-xs font-normal text-muted-foreground sm:hidden">{n.sub}</span></p>
                <span className="hidden whitespace-nowrap text-xs text-muted-foreground sm:block">{n.sub}</span>
                <Button size="sm" variant={i === 0 ? "default" : "outline"} onClick={n.go}>{n.cta}</Button></GroupItem>)}</Group>
                : <p className="fade-in-soft rounded-[var(--r-card)] bg-secondary p-6 text-center text-sm text-muted-foreground">Nada pendiente.</p>}</AutoHeight>
            </section>

            <section id="sistemas" className="scroll-mt-6 lg:row-span-2">
              <h2 className="mb-3 flex items-baseline justify-between px-1 text-[15px] font-semibold">Sistemas<span className="text-xs font-normal text-muted-foreground">{systems.length}</span></h2>
              <Group>{[...systems].sort((a, b) => ["drift", "none", "review", "ok"].indexOf(a.st) - ["drift", "none", "review", "ok"].indexOf(b.st)).map(s =>
                <GroupButton key={s.id} onClick={() => setDetail({ t: "sys", id: s.id })} className="gap-3 py-3">
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{s.name}</span><span className="block text-xs text-muted-foreground">{s.v ? `v${s.v} · ${s.ago}` : "sin C4"}</span></span>
                  <Badge variant={STATUS[s.st][1]} className="transition-colors duration-500">{STATUS[s.st][0]}</Badge></GroupButton>)}</Group>
            </section>

            <section id="encurso" className="scroll-mt-6">
              <h2 className="mb-3 px-1 text-[15px] font-semibold">En curso</h2>
              <AutoHeight><Group>{jobs.map(j => (
                <GroupButton key={j.id} onClick={() => setDetail({ t: "job", id: j.id })} className="fade-in-soft grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 py-3 sm:grid-cols-[minmax(0,1fr)_auto_76px]">
                  <span className="min-w-0"><span className="block truncate text-sm font-medium">{j.title}</span><span className="block truncate text-xs text-muted-foreground">{j.role}</span></span>
                  <span className="col-span-2 row-start-2 flex items-center gap-2.5 sm:col-span-1 sm:col-start-2 sm:row-start-1"><Track stage={j.stage} />
                    <span className="w-[74px] whitespace-nowrap text-xs font-medium">{j.id === "onbn" && !j.ready ? <span className="axel-text">Axel · {j.prog}%</span> : j.ready ? "Por revisar" : j.sent && j.stage === 5 ? "En comité" : STAGES[j.stage]}</span></span>
                  <span className="col-start-2 row-start-1 whitespace-nowrap text-right text-xs text-muted-foreground sm:col-start-3">{j.due.replace(/^(vence|comité) /, "")}</span>
                </GroupButton>))}</Group></AutoHeight>
            </section>
          </div>
          <p className="mt-10 px-1 text-xs text-muted-foreground">Simulación con datos de ejemplo · <Button variant="link" size="sm" className="h-auto px-0 text-xs" onClick={() => location.reload()}>Reiniciar</Button></p>
        </main>
      </div>

      {/* detail */}
      <Sheet open={!!detail} onOpenChange={o => !o && setDetail(null)}>
        <SheetContent className="gap-0 overflow-y-auto p-0 sm:max-w-md">
          {dj && (() => { const j = dj, s = sysOf(j.sys), need = needFor(j.id); return <>
            <div className="p-6 pb-2 pr-14"><SheetTitle className="text-xl tracking-tight">{j.title}</SheetTitle><SheetDescription>{s.name} · {j.due}</SheetDescription></div>
             <div className="grid gap-6 p-6">
              <div className="flex gap-3"><Avatar><AvatarFallback className="text-xs">{initials(j.by)}</AvatarFallback></Avatar><div className="text-sm"><p><b>{j.by}</b> · {j.role}</p><p className="text-muted-foreground">«{j.why}»</p></div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Recorrido</p>
                <ol>{STAGES.map((st, i) => <li key={st} className="relative flex items-center gap-3 py-1.5 text-sm">
                  {i < STAGES.length - 1 && <span className={cn("absolute left-[9px] top-[22px] h-[calc(100%-10px)] w-0.5 transition-colors duration-700", i < j.stage ? "bg-foreground/80" : "bg-foreground/10")} />}
                  <span className={cn("relative z-10 grid size-5 place-items-center rounded-full border-2 transition-colors duration-700", i < j.stage ? "border-transparent bg-foreground text-background" : i === j.stage ? "border-brand bg-card" : "border-foreground/10 bg-card")}>{i < j.stage ? <Check className="size-3" strokeWidth={3} /> : i === j.stage && <CircleDot className="size-3 text-brand" />}</span>
                  <span className={cn(i > j.stage && "text-muted-foreground", i === j.stage && "font-semibold")}>{st}{i === 5 && j.stage <= 5 && !j.obs && <span className="font-normal text-muted-foreground"> · no aplica</span>}</span>
                  {AXEL_STAGES.includes(i) && <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-ink"><Cube size={11} mood="still" />lo hace Axel</span>}</li>)}</ol></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Entregables</p><div className="flex flex-wrap gap-1.5">{j.dels.map(x => <Badge key={x} variant="code">{x}</Badge>)}</div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Actividad</p><ul className="grid gap-2 text-[13px]">{j.log.map((l, i) => <li key={i} className="flex gap-2"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />{l}</li>)}</ul></div>
              {need ? <Button variant="brand" onClick={need.go}><Sparkles />{need.cta} con Axel</Button> : <p className="rounded-[var(--r-inner)] bg-secondary p-3.5 text-xs text-muted-foreground">{j.id === "onbn" && !j.ready ? "Axel está dibujando. Te avisa al terminar." : j.stage === 1 ? "Continúa en el chat de Axel." : "Esperando a otras personas. Axel te avisa si algo cambia."}</p>}
            </div></> })()}
          {detail?.t === "past" && <><div className="p-6 pb-2 pr-14"><SheetTitle className="text-xl tracking-tight">Entregados</SheetTitle><SheetDescription>{past.length} trabajos cerrados</SheetDescription></div>
            <div className="p-6"><Group>{past.map(p => <GroupItem key={p.title} className="gap-3 py-3 text-sm"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-success/12 text-success"><Check className="size-3.5" strokeWidth={2.5} /></span><div className="min-w-0 flex-1"><p className="truncate font-medium">{p.title}</p><p className="truncate text-xs text-muted-foreground">{p.out} · {p.by}</p></div><span className="whitespace-nowrap text-xs text-muted-foreground">{p.when}</span></GroupItem>)}</Group></div></>}
          {ds && (() => { const s = ds, need = needFor(undefined, s.id), pend = jobs.find(j => j.sys === s.id); return <>
            <div className="p-6 pb-2 pr-14"><SheetTitle className="text-xl tracking-tight">{s.name}</SheetTitle><SheetDescription>{s.owner} · fuente: {s.src}</SheetDescription></div>
             <div className="grid gap-6 p-6">
              <div className="flex items-center gap-2"><Badge variant={STATUS[s.st][1]}>{STATUS[s.st][0]}</Badge><span className="text-xs text-muted-foreground">{s.v ? `C4 v${s.v} · ${s.ago}` : "Sin documentación"}</span></div>
              {s.docs.some(x => !isDoc(x)) && <div className="overflow-hidden rounded-[var(--r-inner)] ring-1 ring-border"><Diagram k={s.docs.includes("C2") ? "C2" : "C1"} sys={s} /></div>}
              {s.changes && <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Cambios en el código desde v{s.v}</p><ul className="grid gap-1.5 text-sm">{s.changes.map(([op, t]) => <li key={t} className="flex gap-2"><span className="font-mono font-bold text-warn-ink">{op}</span>{t}</li>)}</ul></div>}
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Documentación</p><div className="flex flex-wrap gap-1.5">{s.docs.length ? s.docs.map(x => <Badge key={x} variant="code">{x}</Badge>) : <span className="text-sm text-muted-foreground">Ninguna todavía</span>}</div></div>
              <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Decisiones (ADR)</p><p className="text-sm">{s.adrs.length ? s.adrs.join(", ") : "Ninguna registrada"}</p></div>
              {pend && <div><p className="mb-2 text-xs font-semibold text-muted-foreground">Trabajo abierto</p><button className="w-full rounded-[var(--r-inner)] bg-secondary p-3.5 text-left text-sm transition-colors hover:bg-muted" onClick={() => setDetail({ t: "job", id: pend.id })}>{pend.title} <span className="text-muted-foreground">· {STAGES[pend.stage]}</span></button></div>}
              {need ? <Button variant="brand" onClick={need.go}><Sparkles />Actualizar con Axel</Button> : s.docs.length ? <Button variant="secondary" onClick={() => toast("Descarga simulada")}><Download />Descargar documentación</Button> : null}
            </div></> })()}
        </SheetContent>
      </Sheet>

      {/* Axel */}
      <section role="dialog" aria-label="Axel" aria-hidden={!sheet} inert={!sheet} style={{ viewTransitionName: "axel-panel" }}
        className={cn("fixed z-30 flex origin-bottom-right flex-col overflow-hidden bg-background transition-[opacity,transform,translate,scale] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
          big ? "inset-0 lg:left-[72px] lg:shadow-[var(--float)]" : "bottom-24 right-4 h-[min(680px,calc(100svh-8rem))] w-[min(420px,calc(100vw-2rem))] rounded-[var(--r-panel)] shadow-[var(--float)]",
          sheet ? "scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-[.97] opacity-0 duration-300")}>{chat}</section>
      <div className={cn("fixed bottom-4 right-4 z-30 flex items-center gap-2", big && sheet && "hidden")}>
        {!sheet && needs.length > 0 && <button onClick={open} className="glass animate-in fade-in slide-in-from-right-3 rounded-full px-3.5 py-2 text-xs font-semibold shadow-[var(--float)] duration-500 hover:bg-card">{needs.length === 1 ? "1 cosa te espera" : `${needs.length} cosas te esperan`}</button>}
        <button onClick={() => setSheet(o => !o)} aria-label={sheet ? "Minimizar Axel" : "Abrir Axel"} aria-expanded={sheet}
          className="glass relative grid size-16 place-items-center rounded-[22px] shadow-[var(--float)] transition-[translate,box-shadow,scale] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 active:scale-95">
          <Cube size={30} mood={mood} glow />
          {needs.length > 0 && !sheet && <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full border-2 border-background axel-fill text-[10px] font-bold text-white">{needs.length}</span>}
        </button>
      </div>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-[min(1000px,calc(100vw-2rem))] sm:max-w-[min(1000px,calc(100vw-2rem))]">
          <DialogTitle>{tab} · {ctx ? sysOf(ctx.sys).name : ""}</DialogTitle><DialogDescription className="sr-only">Vista ampliada del diagrama</DialogDescription>
          {ctx && <div className="overflow-hidden rounded-[var(--r-inner)] ring-1 ring-border"><Diagram k={tab} sys={shown(sysOf(ctx.sys))} /></div>}
        </DialogContent>
      </Dialog>
      <Toaster position="bottom-center" />
    </TooltipProvider>)
}
