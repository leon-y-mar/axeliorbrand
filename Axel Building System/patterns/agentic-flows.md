# Patrones agénticos (Figma → página *Referencias UI*)

Ejemplos de referencia, no especificación final. Muestran cómo los componentes se combinan en un producto agéntico para arquitectura, ingeniería y DevSecOps.

| # | Pantalla | Componentes clave | Principio |
|---|---|---|---|
| 01 | Chat con agente | Sidebar, Avatar (Agent), Card de plan, Badge, Progress por pasos, Textarea + chips, Kbd | El agente muestra **qué va a hacer** antes de hacerlo y su progreso paso a paso |
| 02 | Dashboard | Cards de KPI, Chart, Table, Badge, Item (actividad) | Estado de proyectos y agentes de un vistazo |
| 03 | Tabla de vulnerabilidades | Data Table, filtros, selección masiva, Sheet de detalle | Triage rápido sin perder contexto |
| 04 | Notificaciones | Popover + Tabs Line, Toasts (Sonner), Alert info | Notificaciones accionables (aprobar desde la notificación) |
| 05 | Confirmación human-in-the-loop | Alert Dialog, resumen de impacto en Code, Checkbox de reconocimiento | Acciones de alto riesgo requieren decisión humana explícita e informada |
| 06 | Iteraciones | Historial de versiones, comparación v2→v3, diff, composer con feedback | El usuario dirige al agente iterando; cada versión es trazable |
| 07 | Login (web y mobile) | Field, Input, Checkbox, Button, Separator, Alert; en web además Card, Avatar (Agent) y Badge | Una sola acción primaria; el error dice cómo resolverlo y **no revela** si el correo existe |

## Reglas para UI agéntica
1. **Transparencia:** mostrar el razonamiento resumido, las fuentes y las herramientas usadas.
2. **Control:** toda acción con efecto externo (deploy, merge, envío a cliente) pasa por aprobación; el nivel de fricción escala con el riesgo.
3. **Reversibilidad:** indicar si hay rollback y por cuánto tiempo.
4. **Identidad:** el agente siempre se distingue de una persona (Avatar Agent, etiqueta "Agente").
5. **Estados del agente:** Pensando · Ejecutando (paso N de M) · Esperando aprobación · Completado · Falló — cada uno con icono + texto.
6. **Trazabilidad:** versiones (v1, v2…) con el feedback que originó cada una.

## 07 · Login
[Web](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1262) · [Mobile](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1406) · [Documentación](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1733)

- **Web (1440):** dos columnas de 720; formulario de 360 centrado y panel de producto sobre `sidebar`.
- **Mobile (390):** una columna, margen 24, sin panel. Inputs en Body/Default (16px) para evitar el zoom de iOS.
- **Estados (en mobile):** Default · Campo inválido (Input Invalid + mensaje) · Credenciales incorrectas (Alert Destructive) · Cargando (spinner + "Entrando…", `aria-busy`).
- **A11y:** `autocomplete="username"` / `"current-password"`; Alert con `role="alert"`; al fallar la validación, foco al primer campo con error.
