# 07 · Login

[Pantalla base](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1262) · [Documentación en Figma](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=47-1733)

## A · Correo y contraseña
| Caso | Cuándo | Mensaje | Componente |
|---|---|---|---|
| [A1 Campos vacíos](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1321) | Al enviar sin datos; foco a Correo | Ingresa tu correo. / Ingresa tu contraseña. | FieldError |
| [A2 Correo inválido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1415) | Al salir del campo o enviar | Ingresa un correo válido, ej. ana@empresa.com. | FieldError |
| [A3 Cargando](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1507) | Validando datos; evita doble envío | Ingresando… | Button + spinner |
| [A4 Credenciales incorrectas](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1637) | Correo o contraseña no coinciden | No pudimos iniciar tu sesión. Correo o contraseña incorrectos. Revísalos o restablece tu contraseña. | Alert Destructive |
| [A5 Demasiados intentos](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1745) | 5 fallos con el mismo correo, exista o no | Demasiados intentos. Vuelve a intentarlo en 15 minutos o restablece tu contraseña. | Alert Warning, Ingresar disabled |
| [A6 Cuenta desactivada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1859) | Solo si la contraseña es correcta | Tu acceso está desactivado. Pide a tu administrador que lo reactive. | Alert Destructive |
| [A7 Sesión expirada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-1967) | Al volver tras inactividad | Tu sesión expiró. Ingresa de nuevo para continuar donde te quedaste. | Alert Info |

## B · Microsoft
| Caso | Cuándo | Mensaje | Componente |
|---|---|---|---|
| [B1 Conectando](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2072) | Al abrir la ventana de Microsoft | Conectando con Microsoft… | Button + spinner |
| [B2 Ingreso cancelado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2173) | Cerró la ventana o rechazó permisos (`AADSTS65004`) | No completaste el ingreso con Microsoft. Inténtalo de nuevo o usa tu correo y contraseña. | Alert Default |
| [B3 Cuenta sin acceso](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2276) | Usuario no asignado a la app (`AADSTS50105`) | Tu cuenta no tiene acceso a Axel. Pide acceso a tu administrador o ingresa con otra cuenta. | Alert Destructive |
| [B4 Falta aprobación](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2376) | Requiere consentimiento de administrador (`AADSTS90094`) | Tu empresa aún no autoriza Axel. Pide a tu administrador de Microsoft que apruebe la aplicación. | Alert Warning |
| [B5 Bloqueado por política](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2476) | Acceso condicional (`AADSTS53003`) | Tu empresa bloqueó este ingreso. Prueba desde un dispositivo o una red autorizados, o contacta a tu equipo de TI. | Alert Destructive |
| [B6 Microsoft obligatorio](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2576) | El dominio solo permite Microsoft | Tu empresa ingresa con Microsoft. Elige "Continuar con Microsoft" para entrar. | Alert Info, Ingresar disabled |
| [B7 Error de conexión](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2683) | Sin respuesta o error no previsto | No pudimos conectar con Microsoft. Inténtalo en unos minutos o usa tu correo y contraseña. | Alert Destructive |

## C · Errores genéricos
| Caso | Cuándo | Mensaje | Componente |
|---|---|---|---|
| [C1 Sin conexión](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2784) | El navegador no tiene red; conserva lo escrito | No tienes conexión a internet. Revisa tu red e inténtalo de nuevo. | Alert Warning |
| [C2 Error inesperado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-2892) | Falla del servidor (5xx) | Algo falló de nuestro lado. Inténtalo de nuevo. Si continúa, envía este código a soporte: AX-7F3K2. | Alert Destructive |
| [C3 Mantenimiento](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3000) | Servicio no disponible (503) | Axel está en mantenimiento. Podrás ingresar desde las 14:00. | Alert Warning, botones disabled |

## D · Verificación en dos pasos
| Caso | Cuándo | Mensaje | Componente |
|---|---|---|---|
| [D1 Código](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3111) | Tras una contraseña correcta | Ingresa el código de 6 dígitos de tu app autenticadora. | Input OTP |
| [D2 Código incorrecto](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3230) | No coincide; conserva los dígitos | Código incorrecto. Revísalo e inténtalo de nuevo. | Input OTP + FieldError |
| [D3 Código vencido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3355) | El código cambió antes de enviarlo | El código venció. Ingresa el código actual. | Input OTP + FieldError |

## E · Recuperar contraseña
| Caso | Cuándo | Mensaje | Componente |
|---|---|---|---|
| [E1 Solicitar enlace](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3481) | Desde "¿Olvidaste tu contraseña?" | Te enviaremos un enlace para crear una nueva. | Field |
| [E2 Enlace enviado](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3583) | Igual si la cuenta existe o no | Si {correo} tiene una cuenta, recibirás un enlace válido por 30 minutos. | Button Outline con espera de 45 s |
| [E3 Nueva contraseña](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3690) | Al abrir un enlace válido | Mínimo 12 caracteres. | Field × 2 |
| [E4 Contraseña no válida](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3808) | Error junto a cada campo | Usa al menos 12 caracteres. / Las contraseñas no coinciden. | FieldError |
| [E5 Enlace vencido](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-3945) | Caducó o ya se usó | Este enlace ya no es válido. Venció o ya se usó. Pide uno nuevo para continuar. | Button Default |
| [E6 Contraseña actualizada](https://www.figma.com/design/AqHWD98nk9k6hvbIT7ZPEt/Axel-System?node-id=51-4047) | Vuelve al ingreso con el correo completo | Contraseña actualizada. Ingresa con tu nueva contraseña. | Alert Success |

## Reglas
- **Alert:** Destructive = falló · Warning = hay que esperar o pedir algo · Info = contexto · Success = listo · Default = cancelado.
- **Privacidad:** el ingreso y la recuperación nunca confirman si un correo existe. Los límites de intentos se aplican igual a correos sin cuenta.
- **Logo de Microsoft:** `Icon/microsoft`, sin recolorear ni deformar.
- **A11y:** `autocomplete="username"`, `"current-password"`, `"new-password"` y `"one-time-code"`; Alert con `role="alert"`; FieldError unido con `aria-describedby`; foco al primer campo con error.

## Valores por confirmar con desarrollo
5 intentos · bloqueo de 15 min · enlace de 30 min · reenvío a los 45 s · mínimo 12 caracteres · formato del código de soporte.

## Referencias
- [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [OWASP Forgot Password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)
- [Códigos de error de Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes) · [Guía de marca del botón de Microsoft](https://learn.microsoft.com/en-us/entra/identity-platform/howto-add-branding-in-apps)
