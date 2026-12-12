# &gt;_ Rootward

Un curso/roadmap **gamificado** y **bilingüe (EN/ES)** para aprender ciberseguridad desde cero
hasta obtener resultados reales (pentesting, bug bounty, blue team). Estética hacker / ciberpunk.
Construido con **Astro** · sin backend · todo el progreso vive en `localStorage`.

A gamified, bilingual (EN/ES) cybersecurity roadmap — from absolute zero to landing real results.
Built with Astro, fully static, progress stored client-side.

## Quickstart

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview
```

> Requiere Node. Este proyecto fija **Astro 4** para compatibilidad con Node 22.22.
> Si actualizas a Node ≥ 22.23.4 puedes subir a Astro 5 (`npm i astro@latest`).

## Qué incluye / What's inside

- **12 módulos** en 5 tiers: Iniciación → Sistemas base → Ops ofensivas → Ops defensivas → Nivel pro.
  - `00` Mentalidad y ética · `01` Monta tu lab · `02` Linux · `03` Redes · `04` Cripto
  - `05` Recon · `06` Hacking web (OWASP) · `07` Explotación · `08` Privesc
  - `09` Active Directory · `10` Blue team · `11` Carrera, certis e informes
- Cada módulo: objetivos, briefing teórico, chuletas de comandos, laboratorio práctico,
  recursos externos, test de conocimiento y un **reto "Capture The Flag"**.
- **Gamificación**: XP, 7 rangos (Script Kiddie → Elite Operator), 12 logros, rachas,
  barra de progreso global, perfil con estadísticas.
- **Arena CTF**: todos los retos en un sitio. **Glosario** buscable. **Arsenal** de herramientas.
- **Terminal oculta**: pulsa la tecla <kbd>`</kbd> en cualquier página para abrir un toolkit
  (base64, rot13, hex, sha256…) que te ayuda a resolver los retos.

## Cómo funcionan los retos / How challenges work

Las respuestas de los CTF **nunca se envían en claro**: cada reto guarda el
`sha256(answer.trim().toLowerCase())` y el navegador compara el hash de tu intento.
Un reto (módulo 00) esconde la flag en un **comentario HTML** — ábrelo con *ver código fuente*.
Otro (módulo 06) valida la contraseña **en el cliente** a propósito, para que aprendas
la lección más importante del hacking web: *nunca confíes en el cliente*.

## Aviso ético / Ethics

Practica **solo** en tu propio laboratorio, en plataformas creadas para ello
(TryHackMe, Hack The Box, PortSwigger Academy, OverTheWire…) o en objetivos con
**permiso explícito por escrito**. El acceso no autorizado es delito.

## Estructura

```
src/
  data/        contenido del curso (módulos, glosario, arsenal, i18n, gamificación)
  layouts/     Base.astro (nav, terminal oculta, chip de XP)
  pages/
    index.astro            redirección por idioma
    [lang]/index.astro     roadmap
    [lang]/[module].astro  página de módulo (lecciones, quiz, reto)
    [lang]/ctf.astro · glossary.astro · arsenal.astro · profile.astro
  scripts/game.ts   motor de XP/logros/estado (localStorage)
  styles/global.css theme ciberpunk
```
