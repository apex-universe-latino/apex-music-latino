# Design System: Apex Music Latino (Artist OS)
**Project ID:** 6382206576181163093

## 1. Visual Theme & Atmosphere
**The Creative North Star: "The Sonic Curator"**
The aesthetic is a high-end, cinematic digital void designed for the future of Latin music. It rejects the flat, utility-first look of standard streaming platforms in favor of a curated, editorial experience. The interface feels like a private gallery—expansive, sophisticated, and data-driven.

## 2. Color Palette & Roles
*   **Deep Obsidian (#131313):** The base canvas. A deep, non-pure black that provides atmospheric depth and frames high-energy accents.
*   **Neon Pulse Green (#00FF41):** The primary action color. Used for "Publish," "Live" indicators, and critical call-to-actions.
*   **Electric Signal Blue (#00E3FD):** The secondary accent. Used for interactive elements, data visualizations, and "Pull" actions.
*   **Arcoiris Red (#E60000):** Brand legacy accent. Reserved for high-alert items or specific genre-themed highlights (e.g., Tango).
*   **Glass Surface (#353534 at 40-60%):** Used with backdrop blur (20px) for floating navigation and player controls.

## 3. Typography Rules
*   **Editorial Headers (Space Grotesk):** Futuristic, technical, and authoritative. Used for massive artist titles and section headers.
*   **Functional Body (Inter):** Highly legible and neutral. Used for metadata, fan counts, and detailed descriptions.
*   **Typographic Strategy:** A "Power Gap" is used where massive headlines sit directly above small, whisper-quiet labels to create a curated, high-end feel.

## 4. Component Stylings
*   **Buttons:** Generously rounded (`ROUND_FOUR`). Primary buttons use a linear gradient from #EBFFE2 to #00FF41 at a 45-degree angle.
*   **Spotlight Elements:** Interactive "Spotlight" effects (`spotlight-pulse` animation) guide users through onboarding by pulsing a translucent glow over target elements.
*   **Cards/Containers:** Defined through tonal layering (recessed `surface_container_low` vs elevated `surface_container_high`) rather than 1px borders.
*   **Inputs:** Background-filled using `surface_container_highest` with a "Ghost Border" at 15% opacity.

## 5. Layout Principles
*   **Intentional Asymmetry:** Hero elements are often offset to create a cinematic pace and movement.
*   **Whitespace Authority:** Generous negative space is used to ensure the UI feels premium and "uncluttered."
*   **Layering Principle:** Depth is communicated through background tonal shifts (Level 0 Void to Level 3 Glass), mimicking physical layers in a dark studio.

## 6. Logo oficial (aprobado 2026-12-17 — variación 3, "Púrpura profundo")
Archivos: `Branding /final/kit/` (`logo.html`, `apex-logo.css`, `crown_white.png`, PNGs exportados).

*   **Estructura (de arriba a abajo):** corona blanca con anillo completo (nunca recortar el anillo) → **APEX** → **MUSIC** → **LATINO**, centrado.
*   **Pirámide invertida:** APEX es la línea más ancha, MUSIC un poco más angosta, LATINO la más angosta (proporción aprox. 100% / 86% / 72%).
*   **Tamaño de la corona:** 4.2× la altura de APEX (corona protagonista).
*   **Tipografía:** Outfit (la fuente principal del sitio). APEX 800, MUSIC 600, LATINO 300. El texto se hace más pequeño y más claro hacia abajo.
*   **Color:** solo APEX lleva color. Degradado púrpura profundo: #4C1D95 → #7C3AED → #A855F7 → #C026D3 → #FF2D95. MUSIC blanco (#FFFFFF). LATINO gris claro (#9AA6B2).
*   **Movimiento (web y video):** el degradado de APEX se desliza de ida y vuelta por la familia púrpura-rosa (7 s, ease-in-out, `alternate`). Se desactiva con "reducir movimiento".
*   **Fondo:** oscuro (#0B0D10 o #000). No usar sobre fondos claros sin versión invertida.
*   **Perfil (Facebook, WhatsApp, Instagram):** solo la corona centrada, porque las plataformas recortan en círculo.
*   **Idioma:** todo el contenido público en español.
