# Axel Building System

Especificación visual y de comportamiento de los componentes **shadcn/ui** adaptados a Axel, plataforma agéntica para arquitectura, ingeniería y DevSecOps.

> **Para quién:** Diseño define *look & feel* y comportamiento (este documento + Figma). Desarrollo implementa con shadcn/ui + Tailwind usando los tokens de `tokens/`.

- **Figma:** [Axel System](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System)
- **Primary:** `#B371FF` · **Tipografía:** Space Grotesk (UI) + JetBrains Mono (código)
- **Temas:** Light / Dark · **Accesibilidad:** WCAG 2.2 AA

## Estructura

| Archivo | Contenido |
|---|---|
| [`foundations.md`](foundations.md) | Color, contraste, tipografía, espaciado, radios, sombras, iconos, motion, accesibilidad |
| [`components/actions.md`](components/actions.md) | Button, Icon Button, Button Group, Toggle / Toggle Group, Kbd |
| [`components/forms.md`](components/forms.md) | Input, Textarea, Field, Input Group, Input OTP, Checkbox, Radio, Switch, Slider, Select, Native Select, Combobox, Calendar / Date Picker, Label |
| [`components/data-display.md`](components/data-display.md) | Badge, Avatar, Card, Separator, Skeleton, Spinner, Typography, Item, Table / Data Table, Chart, Empty, Aspect Ratio, Carousel, Scroll Area, Resizable |
| [`components/feedback-overlays.md`](components/feedback-overlays.md) | Alert, Progress, Sonner (toast), Tooltip, Hover Card, Popover, Dialog, Alert Dialog, Sheet, Drawer |
| [`components/navigation.md`](components/navigation.md) | Tabs, Accordion, Collapsible, Breadcrumb, Pagination, Navigation Menu, Menubar, Dropdown / Context Menu, Command, Sidebar |
| [`patterns/agentic-flows.md`](patterns/agentic-flows.md) | Patrones del producto agéntico (página *Referencias UI*) |
| [`patterns/login.md`](patterns/login.md) | Flujo de login: 23 casos en web y mobile con mensajes, disparadores y componentes |
| [`prototypes/login/index.html`](prototypes/login/index.html) | Prototipo funcional del login con los 23 casos y carrusel |
| [`tokens/globals.css`](tokens/globals.css) | Variables CSS listas para shadcn/ui (Light/Dark) |
| [`tokens/tokens.json`](tokens/tokens.json) | Mismos tokens en formato W3C Design Tokens |

## Decisiones clave

1. **Texto sobre primary = `purple/950` (#1E0A3C), no blanco.** Blanco sobre #B371FF da **3.1:1** (falla AA para texto normal). #1E0A3C da **5.8:1**.
2. **Texto/links púrpura** sobre fondo claro usan `primary-text` = `purple/700` #7A2EDB (**6.5:1**). En dark, `purple/300`.
3. **Focus visible siempre:** anillo de 3px `ring` al 50% + borde `ring`. Nunca `outline: none` sin reemplazo.
4. **Space Grotesk no tiene SemiBold.** Se usa Medium (500) para labels/títulos y Bold (700) para display/H1.
5. **Extensiones sobre shadcn:** `success`, `warning`, `info` (+ `*-subtle`) y `primary-hover`, `primary-subtle`, `primary-text`, necesarias para estados de agentes y severidades de seguridad.

## Cómo leer cada componente

Cada ficha sigue: **Uso → Anatomía → Variantes → Tamaños → Estados → Tokens → Comportamiento → Hacer / Evitar → Accesibilidad.**

## Referencias

- [shadcn/ui](https://ui.shadcn.com) · [Radix Primitives](https://www.radix-ui.com/primitives) (a11y de overlays y menús)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/)
- Benchmark de producto técnico: [Vercel Geist](https://vercel.com/geist), [GitHub Primer](https://primer.style), [IBM Carbon](https://carbondesignsystem.com)
- Patrones agénticos: Linear, Cursor, GitHub Copilot Workspace (aprobaciones, diffs, iteraciones)
