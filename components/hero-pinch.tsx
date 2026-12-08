"use client"
import { useRef, type CSSProperties, type PointerEvent } from "react"
import { Pinch } from "@/components/textures/pinch"

/*
 * Capas, de atrás hacia delante:
 * 1. Base: violeta casi negro
 * 2. Malla de gradientes púrpura/magenta/índigo que deriva lento
 * 3. Textura Pinch en lavanda con overlay (toma el color de la malla)
 * 4. Halo que sigue al cursor (screen)
 * 5. Destellos: barrido diagonal + chispas que titilan
 * 6. Viñeta para empujar los bordes hacia atrás
 */

const SPARKS = [
	{ x: 18, y: 22, s: 1, d: 0 },
	{ x: 74, y: 16, s: 0.7, d: 1.4 },
	{ x: 86, y: 62, s: 1.2, d: 2.6 },
	{ x: 32, y: 78, s: 0.8, d: 3.3 },
	{ x: 55, y: 40, s: 0.6, d: 4.1 },
	{ x: 9, y: 55, s: 0.9, d: 5.2 },
]

const CSS = `
.hp{position:relative;width:100%;height:100%;overflow:hidden;background:#07030f;isolation:isolate;--mx:50%;--my:50%}
.hp>*{position:absolute;inset:0;pointer-events:none}
.hp-mesh{inset:-20%;filter:blur(40px) saturate(1.2);
 background:
  radial-gradient(40% 45% at 22% 28%,#6d28d9 0%,transparent 70%),
  radial-gradient(35% 40% at 78% 24%,#a21caf 0%,transparent 70%),
  radial-gradient(45% 50% at 62% 82%,#4c1d95 0%,transparent 72%),
  radial-gradient(30% 35% at 18% 80%,#7e22ce 0%,transparent 70%),
  linear-gradient(160deg,#160828,#07030f);
 animation:hp-drift 22s ease-in-out infinite alternate}
.hp-tex{pointer-events:auto;mix-blend-mode:overlay;opacity:.8;-webkit-mask-image:radial-gradient(75% 70% at 50% 45%,#000 30%,rgba(0,0,0,.25) 100%);mask-image:radial-gradient(75% 70% at 50% 45%,#000 30%,rgba(0,0,0,.25) 100%)}
.hp-glow{mix-blend-mode:screen;transition:background-position .2s;
 background:radial-gradient(22vmax 22vmax at var(--mx) var(--my),rgba(216,180,254,.55),rgba(168,85,247,.25) 35%,transparent 70%)}
.hp-sweep{mix-blend-mode:screen;opacity:.0;
 background:linear-gradient(115deg,transparent 40%,rgba(240,220,255,.18) 48%,rgba(255,255,255,.35) 50%,rgba(240,220,255,.18) 52%,transparent 60%);
 background-size:250% 100%;animation:hp-sweep 9s ease-in-out infinite}
.hp-spark{inset:auto;width:14px;height:14px;transform:translate(-50%,-50%);mix-blend-mode:screen;
 animation:hp-twinkle 6s ease-in-out infinite}
.hp-spark::before,.hp-spark::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%}
.hp-spark::before{width:180px;height:2px;background:linear-gradient(90deg,transparent,rgba(245,230,255,.9),transparent)}
.hp-spark::after{width:14px;height:14px;background:#fff;box-shadow:0 0 12px 4px #e9d5ff,0 0 48px 16px rgba(192,132,252,.6),0 0 120px 40px rgba(147,51,234,.35)}
.hp-vig{background:radial-gradient(120% 90% at 50% 45%,transparent 35%,rgba(5,1,12,.6) 70%,#05010c 100%)}
@keyframes hp-drift{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(4%,-3%) rotate(6deg)}100%{transform:translate(-3%,4%) rotate(-4deg)}}
@keyframes hp-sweep{0%,55%{opacity:0;background-position:120% 0}65%{opacity:1}100%{opacity:0;background-position:-20% 0}}
@keyframes hp-twinkle{0%,100%{opacity:0;scale:calc(.4*var(--s,1))}45%,55%{opacity:1;scale:var(--s,1)}}
@media (prefers-reduced-motion:reduce){.hp-mesh,.hp-sweep,.hp-spark{animation:none}.hp-spark{opacity:.6}}
`

export function HeroPinch({ children }: { children?: React.ReactNode }) {
	const ref = useRef<HTMLDivElement>(null)
	const onMove = (e: PointerEvent<HTMLDivElement>) => {
		const el = ref.current
		if (!el) return
		const r = el.getBoundingClientRect()
		el.style.setProperty("--mx", `${e.clientX - r.left}px`)
		el.style.setProperty("--my", `${e.clientY - r.top}px`)
	}
	return (
		<div ref={ref} className="hp" onPointerMove={onMove}>
			<style>{CSS}</style>
			<div className="hp-mesh" />
			<div className="hp-tex">
				<Pinch tokens={{ "--texture-ink": "#f3e8ff", "--texture-field": "transparent" }} />
			</div>
			<div className="hp-glow" />
			<div className="hp-sweep" />
			{SPARKS.map((s, i) => (
				<span
					key={i}
					className="hp-spark"
					style={{ left: `${s.x}%`, top: `${s.y}%`, "--s": s.s, animationDelay: `${s.d}s` } as CSSProperties}
				/>
			))}
			<div className="hp-vig" />
			{children}
		</div>
	)
}
