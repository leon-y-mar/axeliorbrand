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
| 07 | Login (web y mobile) | Field, Input, Input OTP, Checkbox, Button, Separator, Alert, Badge | Un solo primary; cada error dice cómo resolverlo y **no revela** si el correo existe. Casos en [`login.md`](login.md) |

## Reglas para UI agéntica
1. **Transparencia:** mostrar el razonamiento resumido, las fuentes y las herramientas usadas.
2. **Control:** toda acción con efecto externo (deploy, merge, envío a cliente) pasa por aprobación; el nivel de fricción escala con el riesgo.
3. **Reversibilidad:** indicar si hay rollback y por cuánto tiempo.
4. **Identidad:** el agente siempre se distingue de una persona (Avatar Agent, etiqueta "Agente").
5. **Estados del agente:** Pensando · Ejecutando (paso N de M) · Esperando aprobación · Completado · Falló — cada uno con icono + texto.
6. **Trazabilidad:** versiones (v1, v2…) con el feedback que originó cada una.
