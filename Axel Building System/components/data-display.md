# Data Display

## Badge
Alto 22, padding X 8, radio sm (6), Label/Small. Icono 12 opcional.

| Variante | Fondo | Texto | Uso |
|---|---|---|---|
| Default | `primary` | `primary-foreground` | Destacado, versión activa |
| Secondary | `secondary` | `foreground` | Etiquetas neutras |
| Outline | transparente + `border` | `foreground` | Metadatos |
| Destructive | `destructive` | white | Crítico |
| Success / Warning / Info | `*-subtle` | `success` / `warning` / `info` | Estados de agente, severidades |

Severidades DevSecOps: Crítico = Destructive, Alto = Warning, Medio = Info, Bajo = Secondary. Siempre texto, nunca solo color.

## Avatar
Small 24 · Default 32 · Large 40. Tipo **Initials** (fondo `muted`) o **Agent** (fondo `primary-subtle`, icono bot `primary-text`) — los agentes deben distinguirse visualmente de las personas.

## Card
Fondo `card`, borde `border`, radio `xl` (14), padding 24 (16 en densa), shadow sm opcional. Partes: Header (Title H4 + Description), Content, Footer (acciones a la derecha). Card clicable: hover `accent` borde, foco visible en toda la card.

## Separator · Skeleton · Spinner
- **Separator:** 1px `border`, horizontal o vertical.
- **Skeleton:** `muted` con pulso; reproduce la forma real del contenido. Mostrar si la carga > 300 ms.
- **Spinner:** icono loader 16 rotando; usar dentro de botones o inline. Para procesos de agente largos, preferir Progress o pasos.

## Typography
Ver `foundations.md`. Código inline: fondo `muted`, radio sm, JetBrains Mono 13.

## Item
Fila genérica (media + título + descripción + acciones). Alto mínimo 48, padding 12, hover `accent`.

## Table / Data Table
- Header: Label/Small `muted-foreground`, fondo `muted` @50%, alto 40.
- Filas: alto 48 (40 densa), Body/Small, borde inferior `border`, hover `muted` @50%, seleccionada `primary-subtle`.
- Números alineados a la derecha, `tabular-nums`. IDs/CVEs en Code.
- Toolbar: búsqueda + filtros (Outline) + acciones de vista. Paginación en footer con "N de M seleccionados".
- Selección masiva → barra flotante con acciones contextuales.
- **A11y:** `<table>` semántico, `scope="col"`, sort con `aria-sort`.

## Chart
Paleta: purple 500, teal, sky, orange, pink. Grid `border`, ejes Caption `muted-foreground`. Tooltip = Popover compacto. Siempre leyenda textual y tabla alternativa para lectores de pantalla.

## Empty
Icono 40 en círculo `muted`, título H4, descripción Body/Small `muted-foreground`, 1 acción primaria. Explica el porqué y el siguiente paso.

## Aspect Ratio · Carousel · Scroll Area · Resizable
- **Aspect Ratio:** 16:9 previews de modelos/planos, 1:1 thumbnails.
- **Carousel:** controles visibles (no solo swipe), indicador de posición, sin autoplay.
- **Scroll Area:** scrollbar 8px `border`, visible al hover.
- **Resizable:** handle 1px `border` con grip; cursor `col-resize`; teclas flecha para redimensionar.
