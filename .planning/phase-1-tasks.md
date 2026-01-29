# FASE 1 - Tasks Checklist

## Setup & Infrastructure 🏗️

### Pre-requisitos
- [x] Branch `feature/setup-infrastructure` creado
- [x] Workspace limpio (git status clean)

---

## Tareas Principales

### 1. Inicializar Astro con Bun
- [x] Ejecutar `bun create astro@latest`
- [x] Verificar package.json creado
- [x] Verificar src/pages/index.astro existe
- [x] Commit: `feat: initialize astro project with bun`

### 2. Configurar Tailwind CSS
- [ ] Instalar `tailwindcss` + `@astrojs/tailwind`
- [ ] Crear `tailwind.config.js`
- [ ] Añadir integración en `astro.config.mjs`
- [ ] Crear `src/styles/global.css` con @tailwind directives
- [ ] Configurar output: 'server' en astro.config.mjs
- [ ] Commit: `feat: setup tailwind css configuration`

### 3. Setup Drizzle ORM + SQLite
- [ ] Instalar `drizzle-orm`, `better-sqlite3`, `drizzle-kit`
- [ ] Crear `src/db/schema.ts` con tabla users placeholder
- [ ] Crear `src/db/client.ts` con DB connection
- [ ] Crear `drizzle.config.ts`
- [ ] Añadir script `db:push` en package.json
- [ ] Commit: `feat: add drizzle orm with sqlite`

### 4. Configurar Biome
- [ ] Instalar `@biomejs/biome`
- [ ] Crear `biome.json` con configuración
- [ ] Añadir scripts `lint` y `format` en package.json
- [ ] Ejecutar `bun run format` para formatear código existente
- [ ] Commit: `feat: configure biome linter and formatter`

### 5. TypeScript Strict Mode
- [ ] Actualizar `tsconfig.json` con strict: true
- [ ] Añadir `noUncheckedIndexedAccess: true`
- [ ] Añadir alias `@/*` → `./src/*`
- [ ] Verificar que no hay errores TypeScript
- [ ] Commit: `chore: setup typescript strict mode`

### 6. Gitignore + Env
- [ ] Crear `.gitignore` completo
- [ ] Crear `.env.example` con variables template
- [ ] Verificar que sqlite.db no se sube a git
- [ ] Verificar que node_modules está ignorado

### 7. README.md
- [ ] Escribir descripción del proyecto
- [ ] Documentar stack tecnológico
- [ ] Añadir instrucciones de instalación
- [ ] Documentar comandos disponibles
- [ ] Añadir estructura de carpetas
- [ ] Link a MASTER_PLAN.md
- [ ] Commit: `docs: add setup instructions to readme`

---

## Verificación Final

### Tests Locales
- [ ] `bun install` → sin errores
- [ ] `bun run dev` → servidor inicia en :4321
- [ ] `bun run lint` → no errores
- [ ] `bun run format` → formatea correctamente
- [ ] Navegador muestra página Astro por defecto

### Git Status
- [ ] Todos los commits realizados
- [ ] Branch `feature/setup-infrastructure` actualizado
- [ ] Ningún archivo sensible en git (.env, *.db)

### Documentación
- [ ] phase-1.md actualizado con status completo
- [ ] phase-1-tasks.md con todos los checkboxes marcados
- [ ] MASTER_PLAN.md FASE 1 marcada como ✅ Completa

---

## Próximos Pasos

Al completar:
1. Push de branch `feature/setup-infrastructure`
2. Reportar completitud a agente principal
3. FASE 2 puede iniciar (Database Schema)
4. FASE 3 puede iniciar (UI Components)

---

**Inicio:** 2026-01-29  
**Status:** 🔄 En Progreso
