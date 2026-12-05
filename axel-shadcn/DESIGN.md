# Axel UI · modificaciones a shadcn/ui

Base: shadcn/ui new-york-v4, Tailwind v4. Tipografía: Geist + Geist Mono.
Documentación viva: en el prototipo, abre `#sistema` (icono Sistema UI en la barra lateral).

## Principios
1. **El negro decide, el púrpura es Axel.** Las acciones van en tinta. Púrpura (#9D44B5) y gradiente solo para la IA.
2. **Grupos, no bordes.** Un fondo gris agrupa y el blanco contiene. Radios concéntricos: panel 24, card 20, interior 14, padding 6.
3. **Movimiento que confirma.** Press al .97 en 200ms, hover en 300ms, entradas de 500 a 700ms, curva `cubic-bezier(.22,1,.36,1)`. Respeta reduced-motion.

## Tokens (src/index.css)
| Token | Uso |
|---|---|
| `--primary` (tinta) | botones y acciones |
| `--brand`, `--brand-soft`, `--brand-ink` | Axel, selección |
| `--magenta`, `--sun`, `--electric` | solo dentro de un gradiente |
| `--aura-fill`, `--aura-line`, `--aura` | relleno, línea y luz de Axel |
| `--r-card` 20, `--r-inner` 14, `--r-panel` 24 | radios |
| `--lift`, `--float` | sombra de 1px y sombra flotante |
| `.axel-fill`, `.axel-text`, `.aura`, `.ai-edge`, `.mesh`, `.glass`, `.brand-hairline`, `.reveal` | utilidades de marca |

## Componentes
| Componente | Cambio | Referencia |
|---|---|---|
| Button | Píldora; primario en tinta; variante nueva `brand` (gradiente, solo para acciones de Axel); outline con anillo interior; ghost con hover gris; press .97 | Ref B, Vercel Geist |
| Group (nuevo) | Contenedor gris con filas blancas; `.reveal` muestra acciones al hacer hover o al recibir foco | Ref A, listas de iOS, Linear |
| Badge | Variantes `ok`, `warn`, `quiet`, `brand` (con punto) y `code` (mono, para C1, C2, BPMN) | Vercel, Linear |
| Cubo, aura y borde IA | Caras iridiscentes; aura cónica sin `filter`; `.ai-edge` solo mientras genera | Ref C, Ref E |
| Composer | Chips arriba, campo, y debajo una barra con modelo, adjunto y enviar; foco con halo de marca | Ref C, Claude, ChatGPT |
| Tabs, Toggle, Switch | Píldoras; selección en brand-soft; el switch de Piloto con gradiente | Segmented control de Apple |
| Sheet, Dialog, Popover | Flotantes (inset 8px en el Sheet), radio 24/20, sombra `--float`, overlay con blur | Ref D, macOS, Raycast |
| Input | h-10, rounded-xl, fondo card, foco con halo de marca | Ref B |

## Cuándo no usar el gradiente
- En acciones que deciden por la persona (Enviar, Publicar, Aprobar).
- En estados semánticos (verde, ámbar, rojo).
- Más de una pieza con gradiente por zona de la pantalla.
- Como fondo de texto largo.
