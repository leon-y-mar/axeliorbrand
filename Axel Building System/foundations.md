# Foundations

## 1. Color

### Primitivos (Figma → colección *Primitives*)

| Escala | 50 | 100 | 200 | 300 | 400 | **500** | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| purple | #F7F0FF | #EEDFFF | #DDC0FF | #C99BFF | #BD86FF | **#B371FF** | #9A4FF0 | #7A2EDB | #5E1FAD | #42167A | #1E0A3C |

Neutros: **zinc** (escala de Tailwind, 0 = #FFFFFF … 950 = #09090B).
Estados: red, green, amber, blue (50 / 400 / 600-700 / 900-950). Charts: purple 500, teal #14B8A6, sky #0EA5E9, orange #F97316, pink #EC4899.

### Semánticos (Figma → colección *Theme*, modos Light/Dark)

| Token | Light | Dark | Uso |
|---|---|---|---|
| `background` | zinc/0 | zinc/950 | Fondo de app |
| `foreground` | zinc/950 | zinc/50 | Texto principal |
| `card`, `popover` | zinc/0 | zinc/900 | Superficies elevadas |
| `primary` | purple/500 | purple/500 | Acción principal, selección, foco |
| `primary-foreground` | purple/950 | purple/950 | Texto/icono sobre primary |
| `primary-hover` | purple/600 | purple/400 | Hover de primary |
| `primary-subtle` | purple/50 | purple/950 | Fondos tintados (estado activo, thumbnails) |
| `primary-text` | purple/700 | purple/300 | Links y texto púrpura sobre fondo |
| `secondary`, `muted` | zinc/100 | zinc/800 | Botón secundario, fondos neutros |
| `muted-foreground` | zinc/500 | zinc/400 | Texto secundario, placeholders |
| `accent` / `accent-foreground` | purple/50 / purple/900 | zinc/800 / zinc/50 | Hover de items de menú/lista |
| `destructive` / `-foreground` | red/600 / white | red/600 / white | Acciones irreversibles |
| `success`, `warning`, `info` | green/700, amber/700, blue/700 | */400 | Texto/icono de estado |
| `*-subtle` | */50 | */900 | Fondo de badges/alerts de estado |
| `border` | zinc/200 | zinc/800 | Bordes y divisores |
| `input` | zinc/300 | zinc/700 | Borde de campos |
| `ring` | purple/500 | purple/400 | Anillo de foco |
| `sidebar` / `sidebar-accent` | zinc/50 / zinc/100 | zinc/900 / zinc/800 | Navegación lateral |
| `overlay` | zinc/950 @ 50% | zinc/950 @ 50% | Fondo de modales |

### Contraste verificado

| Combinación | Ratio | Resultado |
|---|---|---|
| purple/950 sobre purple/500 (botón primary) | 5.8:1 | ✅ AA |
| white sobre purple/500 | 3.1:1 | ❌ texto · ✅ solo iconos/gráficos grandes |
| purple/700 sobre white (links) | 6.5:1 | ✅ AA |
| zinc/500 sobre white (muted) | 4.8:1 | ✅ AA |
| purple/500 sobre white (no-texto: borde foco, iconos) | 3.1:1 | ✅ 3:1 (1.4.11) |

**Regla:** nunca uses `primary` como color de texto sobre fondo claro; usa `primary-text`.

## 2. Tipografía

Space Grotesk (Light 300, Regular 400, Medium 500, Bold 700). JetBrains Mono para código.

| Estilo | Tamaño / Línea | Peso | Uso |
|---|---|---|---|
| Display | 48 / 56, −2% | Bold | Hero, portada |
| Heading/H1 | 36 / 44 | Bold | Título de página (marketing/docs) |
| Heading/H2 | 30 / 36 | Medium | Secciones |
| Heading/H3 | 24 / 32 | Medium | Título de vista en app |
| Heading/H4 | 20 / 28 | Medium | Título de card/dialog |
| Body/Large | 18 / 28 | Regular | Lead paragraphs |
| Body/Default | 16 / 24 | Regular | Texto base, inputs |
| Body/Small | 14 / 20 | Regular | Texto de UI densa (tablas, menús) |
| Label/Default | 14 / 20 | Medium | Botones, labels |
| Label/Small | 12 / 16 | Medium | Badges, botones sm |
| Caption | 12 / 16 | Regular | Metadatos, timestamps |
| Overline | 11 / 16, +8%, MAYÚSCULAS | Medium | Encabezados de grupo |
| Code | 13 / 20 · 12 / 16 | JetBrains Mono | Código, IDs, CVEs, planes IaC |

Buenas prácticas: máx. 3 tamaños por vista; líneas de 60–80 caracteres; nunca texto < 12px; usar `tabular-nums` en tablas y métricas.

## 3. Espaciado, radio, sombra

- **Spacing:** escala de 4px → 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64.
  - Dentro de componentes: 4–12. Entre componentes: 16–24. Entre secciones: 32–64.
- **Radius:** `sm` 6 (badges, checkbox) · `md` 8 (botones, inputs) · `lg` 10 (cards pequeñas, toasts) · `xl` 14 (cards, dialogs) · `full` (avatars, pills).
- **Sombras:** `xs` (inputs, botón outline) · `sm` (cards) · `md` (dropdown, popover) · `lg` (dialog, sheet, toast). En dark, preferir borde sobre sombra.

## 4. Iconografía

[Lucide](https://lucide.dev) — 16px por defecto (20px en botones lg/empty states, 32px+ ilustrativo), trazo 2px, color heredado del texto. Icono sin texto ⇒ `aria-label` obligatorio y tooltip.

## 5. Motion

| Token | Duración | Easing | Uso |
|---|---|---|---|
| fast | 100 ms | ease-out | Hover, color |
| base | 150–200 ms | ease-out | Popover, tooltip, dropdown (fade + zoom 95→100) |
| slow | 250–300 ms | ease-in-out | Sheet, drawer, dialog |

Respetar `prefers-reduced-motion`: sustituir desplazamientos por fade. Indicadores de "agente pensando" (spinner, shimmer) deben detenerse también.

## 6. Accesibilidad (mínimos)

- Contraste AA: 4.5:1 texto normal, 3:1 texto grande y componentes no-texto.
- **Target size** ≥ 24×24 (WCAG 2.5.8); recomendado 32–40 en táctil.
- **Focus visible** en todo elemento interactivo; orden de tab = orden visual.
- El color nunca es el único indicador: severidades y estados siempre con icono + texto.
- Overlays: focus trap, `Esc` cierra, foco vuelve al disparador.
- Contenido del agente que se actualiza en vivo → `aria-live="polite"`; errores → `assertive`.
