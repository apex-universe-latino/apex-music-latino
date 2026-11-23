# Mindset Caro — Sistema "Blindaje Patrimonial"

Sistema de diseño aprobado: **verde profundo + champaña + marfil** (reemplaza el crimson/near-black anterior).
Fuentes: **Space Grotesk** (titulares) + **Inter** (texto/UI). Acento único: champaña/oro.

## Archivos (fuente de verdad)
| Archivo | Qué es |
|---|---|
| `mc-tokens.css` | Tokens (colores, fuentes, radios). **Importar primero** en el React app. |
| `blindaje-patrimonial.html` | Landing completa (hero, pilares, beneficios, contenido, testimonios, **formulario de diagnóstico**, comunidad, footer). |
| `blog-blindaje.html` | Sistema de blog: artículo con breadcrumb, ficha de autora, FAQ, relacionados e índice. |
| `diagnostico-blindaje.html` | Página de diagnóstico: **ruleta** de regalo + **calculadora** de protección. |
| `../admin/index.html` | CMS de Carolina, ya reskineado (verde + champaña). Mismos campos/API. |

Todas conservan los `data-cms-field` originales y postean a `/api/lead` → nada downstream se rompe.

## Cómo portarlo al sitio en vivo (React/Vite — repo de Antigravity)
1. Añadir el `<link>` de Google Fonts (Space Grotesk + Inter) al `index.html`.
2. Importar `mc-tokens.css` globalmente y **reemplazar** los colores viejos por `var(--mc-*)`.
3. Tomar el markup/estilos de cada página HTML de referencia como guía 1:1.
> El código fuente del sitio en vivo NO está en este repo (es un build compilado). Estas páginas son la referencia canónica para reconstruirlo.

## Videos (ya existen — NO regenerar desde cero)
El sistema es la **guía de marca** para los videos actuales:
- **Paleta en pantalla:** fondos/lower-thirds en verde profundo `#103A2C`, acentos en champaña `#CBAE74`, texto en marfil `#F4F0E6`.
- **Tipografía en títulos:** Space Grotesk (nombre/claim) + Inter (subtítulos/datos).
- **Intro/outro y lower-thirds** con el logotipo `MINDSET CARO` (CARO en champaña).
Siguiente paso cuando se decida: aplicar intro/outro + lower-thirds de marca a los clips existentes.
