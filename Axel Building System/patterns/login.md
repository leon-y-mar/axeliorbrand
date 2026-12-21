# 07 · Login

[Base web](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1262) · [Base mobile](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-1897) · [Documentación en Figma](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1733) · [Prototipo funcional](../prototypes/login/index.html)

## A · Correo y contraseña
| Caso (web) | Mobile | Cuándo | Mensaje | Componente |
|---|---|---|---|---|
| [A1 Campos vacíos](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1321) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-1971) | Al enviar sin datos; foco a Correo | Ingresa tu correo. / Ingresa tu contraseña. | FieldError |
| [A2 Correo inválido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1415) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2056) | Al salir del campo o enviar | Ingresa un correo válido, ej. ana@empresa.com. | FieldError |
| [A3 Cargando](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1507) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2135) | Validando datos; evita doble envío | Ingresando… | Button + spinner |
| [A4 Credenciales incorrectas](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1637) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2209) | Correo o contraseña no coinciden | No pudimos iniciar tu sesión. Correo o contraseña incorrectos. | Alert Destructive |
| [A5 Demasiados intentos](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1745) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2290) | 5 fallos con el mismo correo, exista o no | Demasiados intentos. Vuelve a intentarlo en 15 minutos. | Alert Warning, Ingresar disabled |
| [A6 Cuenta desactivada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1859) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2371) | Solo si la contraseña es correcta | Tu acceso está desactivado. Comunícate con tu administrador. | Alert Destructive |
| [A7 Sesión expirada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1967) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2452) | Al volver tras inactividad | Tu sesión expiró. Ingresa nuevamente. | Alert Info |

## B · Microsoft
| Caso (web) | Mobile | Cuándo | Mensaje | Componente |
|---|---|---|---|---|
| [B1 Conectando](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2072) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2534) | Al abrir la ventana de Microsoft | Conectando con Microsoft… | Button + spinner |
| [B2 Ingreso cancelado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2173) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2604) | Cerró la ventana o rechazó permisos (`AADSTS65004`) | No pudimos validar tu usuario Microsoft. Inténtalo de nuevo. | Alert Default |
| [B3 Cuenta sin acceso](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2276) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2685) | Usuario no asignado a la app (`AADSTS50105`) | Tu cuenta no tiene acceso a Axel. Pide acceso a tu administrador. | Alert Destructive |
| [B5 Bloqueado por política](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2476) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2766) | Acceso condicional (`AADSTS53003`) | Tu empresa bloqueó este ingreso. Contacta a tu equipo de TI. | Alert Destructive |
| [B7 Error de conexión](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2683) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2847) | Sin respuesta o error no previsto | No pudimos conectar con Microsoft. Inténtalo de nuevo en unos minutos. | Alert Destructive |

## C · Errores genéricos
| Caso (web) | Mobile | Cuándo | Mensaje | Componente |
|---|---|---|---|---|
| [C1 Sin conexión](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2784) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-2929) | El navegador no tiene red; conserva lo escrito | No tienes conexión a internet. Revisa tu red e inténtalo de nuevo. | Alert Warning |
| [C2 Error inesperado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2892) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3010) | Falla del servidor (5xx) | Ocurrió un error inesperado. Inténtalo de nuevo. | Alert Destructive |

## D · Verificación en dos pasos
| Caso (web) | Mobile | Cuándo | Mensaje | Componente |
|---|---|---|---|---|
| [D1 Código](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3111) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3092) | Tras una contraseña correcta | Ingresa el código de 6 dígitos de tu app autenticadora. | Input OTP |
| [D2 Código incorrecto](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3230) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3147) | No coincide; conserva los dígitos | Código incorrecto. Revísalo e inténtalo de nuevo. | Input OTP + FieldError |
| [D3 Código vencido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3355) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3210) | El código cambió antes de enviarlo | El código venció. Ingresa el código actual. | Input OTP + FieldError |

## E · Recuperar contraseña
| Caso (web) | Mobile | Cuándo | Mensaje | Componente |
|---|---|---|---|---|
| [E1 Solicitar enlace](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3481) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3274) | Desde "¿Olvidaste tu contraseña?" | Te enviaremos un enlace para crear una nueva. | Field |
| [E2 Enlace enviado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3583) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3319) | Igual si la cuenta existe o no | Si {correo} tiene una cuenta, recibirás un enlace válido por 30 minutos. | Button Outline con espera de 45 s |
| [E3 Nueva contraseña](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3690) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3356) | Al abrir un enlace válido | Mínimo 12 caracteres. | Field × 2 |
| [E4 Contraseña no válida](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3808) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3418) | Error junto a cada campo | Usa al menos 12 caracteres. / Las contraseñas no coinciden. | FieldError |
| [E5 Enlace vencido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3945) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3491) | Caducó o ya se usó | Este enlace ya no es válido. Venció o ya se usó. Pide uno nuevo para continuar. | Button Default |
| [E6 Contraseña actualizada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-4047) | [Ver](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=54-3528) | Vuelve al ingreso con el correo completo | Contraseña actualizada. Ingresa con tu nueva contraseña. | Alert Success |

## Layout
- **Web 1440:** 2 columnas; formulario 360 centrado y panel con margen 24.
- **Mobile 390:** 1 columna sin panel; margen 24, 48 entre logo y formulario, Input con texto de 16.
- **Carrusel (solo web):** avanza cada 5 s, en bucle. Se detiene con el cursor encima, con foco de teclado o con el botón de pausa. Responde a puntos, flechas y deslizamiento. Con movimiento reducido inicia en pausa. Solo el primer mensaje es del diseño; los otros cuatro son texto de ejemplo.
- **Animación del panel:** nunca toca el texto. Mantiene al menos 24 de separación y se reduce si falta altura.

## Reglas
- **Alert:** Destructive = falló · Warning = hay que esperar o pedir algo · Info = contexto · Success = listo · Default = cancelado.
- **Privacidad:** el ingreso y la recuperación nunca confirman si un correo existe. Los límites de intentos se aplican igual a correos sin cuenta.
- **Logo de Microsoft:** `Icon/microsoft`, sin recolorear ni deformar.
- **A11y:** `autocomplete="username"`, `"current-password"`, `"new-password"` y `"one-time-code"`; Alert con `role="alert"`; FieldError unido con `aria-describedby`; foco al primer campo con error.

## Valores por confirmar con desarrollo
5 intentos · bloqueo de 15 min · enlace de 30 min · reenvío a los 45 s · mínimo 12 caracteres.

## Referencias
- [W3C: carruseles](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [OWASP Forgot Password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)
- [Códigos de error de Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Guía de marca del botón de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/howto-add-branding-in-apps)
