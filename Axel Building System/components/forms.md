# Forms

## Reglas comunes a campos
- Alto 36 (Default) · radio `md` · borde `input` · fondo `background` · shadow xs · texto Body/Small–Default.
- **Placeholder:** `muted-foreground`; nunca sustituye al label.
- **Focus:** borde `ring` + anillo 3px `ring` @50%.
- **Error:** borde `destructive`, anillo `destructive` @20%, mensaje debajo en `destructive` con icono. `aria-invalid="true"` + `aria-describedby` al mensaje.
- **Disabled:** opacidad 50%, `cursor: not-allowed`. **Read-only:** fondo `muted`, sin anillo.

## Label
Label/Default `foreground`. Asociado con `for`/`id`. Indicar opcional "(opcional)" en vez de asterisco en formularios mayormente obligatorios.

## Input
Variantes de contenido: texto, con icono inicial (search), con botón final (copiar/mostrar), file. Tamaño mínimo de ancho: 200.

## Textarea
Min 80 de alto, crece hasta un máximo y luego scroll. Contador opcional ("120/500") en Caption.

## Field / Form
Estructura vertical: Label (gap 8) → Control → Descripción o Error (Caption). Espacio entre fields: 16–24. Validar al salir del campo (blur) y al enviar; no mientras se escribe por primera vez.

## Input Group
Input con addons (prefijo `https://`, sufijo `.axel.dev`, botón). Addon con fondo `muted`, comparte borde y radio con el input.

## Input OTP
Celdas de 36–40, separador opcional (3-3). Pegado completo soportado. Foco avanza automáticamente.

## Checkbox
16×16, radio sm (4). Off: borde `input`. On / Indeterminate: fondo `primary`, check `primary-foreground`. Label clicable, target total ≥ 24px.

## Radio Group
16×16 circular. Seleccionado: borde `primary` y punto `primary`. Flechas navegan entre opciones (roving tabindex).

## Switch
36×20, thumb 16. Off: `input`; On: `primary`. Efecto inmediato (no requiere "Guardar"). Si la acción requiere confirmación, usar Checkbox.

## Slider
Track 6px `muted`, rango `primary`, thumb 16 con borde `primary` y fondo `background`. Mostrar valor actual. Flechas ±1, PageUp/Down ±10.

## Select / Native Select
Trigger igual a Input + chevron. Contenido en Popover con Menu Items (alto 32, hover `accent`, seleccionado con check). Native Select para formularios simples y móvil.

## Combobox
Select con búsqueda (Command dentro de Popover). Usar cuando hay > 7 opciones. Estado vacío: "Sin resultados".

## Calendar / Date Picker
Celdas 32×32, radio md. Hoy: fondo `accent`. Seleccionado: `primary` / `primary-foreground`. Rango: intermedios en `accent`. Navegación con flechas, PageUp/Down cambia mes.
