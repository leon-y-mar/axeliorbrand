# Navigation

## Tabs
- **Default (segmented):** lista con fondo `muted`, padding 4, radio md; activa con fondo `background` + shadow xs.
- **Line:** subrayado 2px `primary` en la activa; texto inactivo `muted-foreground`.
Flechas izq/der mueven el foco; contadores entre paréntesis o Badge.

## Accordion · Collapsible
Trigger Label/Default + chevron que rota 180°. Divisor `border` entre ítems. `aria-expanded`. Accordion: uno o varios abiertos; Collapsible: un bloque.

## Breadcrumb
Body/Small; actual `foreground` (no link, `aria-current="page"`), anteriores `muted-foreground` con hover `foreground`. Separador chevron 14. Colapsar intermedios con `…` si > 4 niveles.

## Pagination
Botones Ghost 36, página actual Outline. Anterior/Siguiente con label. Mostrar "1–20 de 248".

## Navigation Menu · Menubar
- **Navigation Menu:** navegación de sitio con paneles de contenido (marketing/docs).
- **Menubar:** menús tipo aplicación de escritorio (Archivo, Editar…) para editores (ej. visor BIM).

## Dropdown Menu · Context Menu
Contenido `popover`, padding 4, radio md, shadow md, min-width 200. Menu Item alto 32, padding 8, hover `accent`, icono 16, atajo Kbd a la derecha. Grupos con Label (Overline) y separadores. Acción destructiva al final en `destructive`. Context Menu = mismo estilo, abierto con click derecho.

## Command (⌘K)
Dialog 640 con input de búsqueda sin borde, grupos (Sugerencias, Agentes, Proyectos, Acciones), ítem activo en `accent`. Atajos visibles. Para productos agénticos es la entrada principal: "Buscar o preguntar…".

## Sidebar
Ancho 256 (colapsado 56, solo iconos + tooltip). Fondo `sidebar`, borde derecho. Header con workspace switcher, grupos con Overline, ítems alto 32 radio md (activo `sidebar-accent` + texto `foreground` Medium), contador a la derecha. Footer con usuario. Colapsar con `⌘B`.
