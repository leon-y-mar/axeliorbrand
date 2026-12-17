# Actions

## Button

**Uso:** disparar una acción. Una sola acción `Default` (primary) por vista/zona.

**Anatomía:** contenedor · icono inicial (opcional) · label · icono final (opcional).

| Variante | Fondo | Texto | Borde | Cuándo |
|---|---|---|---|---|
| Default | `primary` | `primary-foreground` | — | Acción principal (Enviar, Aprobar, Guardar) |
| Secondary | `secondary` | `foreground` | — | Acción alternativa |
| Outline | `background` | `foreground` | `input` + shadow xs | Acciones terciarias, toolbars |
| Ghost | transparente | `foreground` | — | Acciones de baja jerarquía, en listas/tablas |
| Destructive | `destructive` | `destructive-foreground` | — | Acciones irreversibles (siempre con confirmación) |
| Link | transparente | `primary-text` | — | Navegación inline |

| Tamaño | Alto | Padding X | Texto | Icono |
|---|---|---|---|---|
| Small | 32 | 12 | Label/Small (12) | 16 |
| Default | 36 | 16 | Label/Default (14) | 16 |
| Large | 40 | 24 | Label/Default (14) | 16 |

Radio `md` (8). Gap icono-texto 8 (6 en small).

**Estados:**
- **Hover:** primary → `primary-hover`; secondary/destructive → opacidad 80–90%; outline/ghost → `accent`.
- **Focus:** borde `ring` + anillo 3px `ring` @50%.
- **Disabled:** opacidad 50%, sin puntero, sin hover.
- **Loading:** spinner reemplaza icono inicial, label cambia a gerundio ("Aplicando…"), ancho se mantiene, `aria-busy="true"`.

**Hacer:** verbos concretos ("Aprobar plan", no "OK"). Primary a la derecha en footers de diálogo.
**Evitar:** dos primary juntos; destructive sin confirmación; deshabilitar sin explicar por qué (usar tooltip).
**A11y:** `<button>` nativo; Enter/Space activan; icono-only requiere `aria-label`.

## Icon Button
Cuadrado (32 / 36 / 40). Mismas variantes que Button. Siempre `aria-label` + Tooltip con el nombre y atajo.

## Button Group
Botones adyacentes con radios solo en extremos y borde compartido. Máx. 4–5 acciones; para más, overflow en Dropdown (`…`).

## Toggle / Toggle Group
Botón con estado on/off (`aria-pressed`). On: fondo `accent`, texto `accent-foreground`. Group: `single` (radio-like) o `multiple`. Usar para filtros de vista (Lista/Grid), formato de texto.

## Kbd
Atajo de teclado. Fondo `muted`, borde `border`, texto Code/Small `muted-foreground`, radio sm, alto 20. Mostrar en tooltips, menús y Command (`⌘K`).
