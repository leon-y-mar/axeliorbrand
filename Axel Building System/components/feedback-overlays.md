# Feedback & Overlays

## Alert
Padding 16, radio lg, borde. Icono 16 + Title (Label) + Description (Body/Small).
Variantes: Default (`card`), Info, Success, Warning (fondo `*-subtle`, texto/icono del estado), Destructive. Persistente, en línea con el contenido; no para confirmaciones.

## Progress
Track 8px `primary` @20%, indicador `primary`, radio full. Determinado con % visible; indeterminado con animación. `role="progressbar"` + `aria-valuenow`.

## Sonner (Toast)
Ancho 356, padding 16, radio lg, `popover` + borde + shadow lg. Abajo-derecha, apilados (máx. 3 visibles).
Tipos: default, success, info, warning, error, loading (promise). Duración 4–6 s; con acción ≥ 8 s; errores no se cierran solos. Pausa al hover. `aria-live="polite"` (error: `assertive`).
**Evitar:** información crítica solo en toast.

## Tooltip
Fondo `foreground`, texto `background`, Caption, padding 6×10, radio md. Delay 300–500 ms. Solo texto breve; nunca contenido interactivo. Se muestra también con foco de teclado.

## Hover Card
Preview enriquecido (perfil, recurso). `popover`, padding 16, ancho 320. Solo información complementaria; accesible también por foco.

## Popover
`popover`, borde, radio md–lg, shadow md, padding 16. Contenido interactivo (filtros, formularios cortos, centro de notificaciones). Cierra con Esc o click fuera; foco vuelve al trigger.

## Dialog
Ancho 480–640, padding 24, radio xl, shadow lg, overlay `overlay` 50%. Header (H4 + descripción), cuerpo, footer con acciones a la derecha (Cancelar Outline + acción primaria). Botón cerrar (X) arriba-derecha. Focus trap, Esc cierra.

## Alert Dialog
Para confirmaciones destructivas o de alto riesgo (human-in-the-loop). **No** se cierra con click fuera. Incluye:
1. Icono de advertencia en círculo `destructive` @12%.
2. Título como pregunta ("¿Aplicar cambios en producción?").
3. Impacto concreto (qué se crea/modifica/destruye).
4. Para riesgo alto: checkbox de reconocimiento o escribir el nombre del recurso.
5. Botón destructivo con verbo explícito; foco inicial en **Cancelar**.

## Sheet · Drawer
- **Sheet:** panel lateral (derecha por defecto) 400–540px, para detalle de registro sin perder contexto (ej. vulnerabilidad). Overlay opcional.
- **Drawer:** desde abajo, para móvil. Handle visible 40×4.
