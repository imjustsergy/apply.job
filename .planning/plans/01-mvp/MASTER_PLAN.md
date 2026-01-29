# Master Plan - apply.job Development

## Objetivo
Desarrollar MVP completo (v0.1.0) siguiendo Gitflow con desarrollo paralelo por subagents.

## Estrategia de Desarrollo
- **Workflow:** Gitflow (branches: main, develop, feature/*)
- **Paralelización:** 4 subagents trabajando en fases independientes
- **Stack:** Bun + Astro + Tailwind + SQLite + Claude API

---

## FASE 1: Setup & Infrastructure 🏗️
**Owner:** Subagent #1  
**Branch:** `feature/setup-infrastructure`  
**Duración Estimada:** 2-3 horas

### Objetivos
- Inicializar proyecto Bun + Astro
- Configurar Tailwind CSS + UI base
- Setup SQLite + Drizzle ORM
- Configurar tooling (Biome, TypeScript, Vitest)
- Estructura de carpetas según SPEC

### Entregables
- [ ] `bun create astro@latest` ejecutado
- [ ] Tailwind configurado (tailwind.config.js)
- [ ] Drizzle schema inicial (src/db/schema.ts)
- [ ] Biome config (biome.json)
- [ ] TypeScript strict mode
- [ ] .gitignore + .env.example
- [ ] README.md con setup instructions
- [ ] Primer commit en `develop`

### Commits Planificados
1. `feat: initialize astro project with bun`
2. `feat: setup tailwind css configuration`
3. `feat: add drizzle orm with sqlite`
4. `feat: configure biome linter and formatter`
5. `chore: setup typescript strict mode`
6. `docs: add setup instructions to readme`

---

## FASE 2: Database Schema & Models 🗄️
**Owner:** Subagent #2  
**Branch:** `feature/database-schema`  
**Duración Estimada:** 1-2 horas  
**Dependencia:** FASE 1 completada

### Objetivos
- Diseñar schema completo (users, jobs, generated_assets)
- Crear migrations con Drizzle
- Implementar CRUD helpers
- Seeders para testing

### Entregables
- [ ] Schema: `users` table (perfil base)
- [ ] Schema: `jobs` table (ofertas analizadas)
- [ ] Schema: `generated_assets` table (portfolios/CVs generados)
- [ ] Schema: `shortlinks` table (URL mapping)
- [ ] Migrations auto-generadas
- [ ] Helper functions (insertUser, getJobById, etc.)
- [ ] Seeder script (test data)

### Commits Planificados
1. `feat: define users table schema`
2. `feat: define jobs and assets tables schema`
3. `feat: add shortlinks table for url mapping`
4. `feat: create drizzle migrations`
5. `feat: implement crud helper functions`
6. `test: add seeder script with test data`

---

## FASE 3: UI Components & Layout System 🎨
**Owner:** Subagent #3  
**Branch:** `feature/ui-components`  
**Duración Estimada:** 2-3 horas  
**Dependencia:** FASE 1 completada

### Objetivos
- Diseño sistema de componentes reutilizables
- Layouts base (MainLayout, DashboardLayout)
- Componentes UI (Button, Input, Card, Modal)
- Design tokens (colors, spacing, typography)

### Entregables
- [ ] `src/layouts/MainLayout.astro`
- [ ] `src/layouts/DashboardLayout.astro`
- [ ] `src/components/ui/Button.astro`
- [ ] `src/components/ui/Input.astro`
- [ ] `src/components/ui/Card.astro`
- [ ] `src/components/ui/Modal.tsx` (React island)
- [ ] `src/styles/tokens.css` (design system)
- [ ] Tailwind config con custom theme
- [ ] Storybook básico o page de demo

### Commits Planificados
1. `feat: create main and dashboard layouts`
2. `feat: add button component with variants`
3. `feat: implement input and form components`
4. `feat: add card component for content display`
5. `feat: create modal component with react`
6. `style: define design tokens and tailwind theme`
7. `docs: add component demo page`

---

## FASE 4: Onboarding Flow 📝
**Owner:** Subagent #4  
**Branch:** `feature/onboarding-flow`  
**Duración Estimada:** 3-4 horas  
**Dependencia:** FASE 2 + FASE 3 completadas

### Objetivos
- Formulario multi-step para perfil usuario
- Validación de datos (Zod)
- Persistencia en SQLite
- UX smooth con progress indicator

### Entregables
- [ ] `/onboarding` page con stepper
- [ ] Step 1: Datos personales
- [ ] Step 2: Experiencia profesional (multi-item)
- [ ] Step 3: Skills (tags input con auto-complete)
- [ ] Step 4: Educación
- [ ] Step 5: Proyectos + Links sociales
- [ ] Validación con Zod schemas
- [ ] API endpoint: `POST /api/onboarding`
- [ ] Redirect a dashboard tras completar

### Commits Planificados
1. `feat: create onboarding page with stepper`
2. `feat: add personal info form step`
3. `feat: implement experience form with multi-item`
4. `feat: add skills input with tags`
5. `feat: create education and projects steps`
6. `feat: add zod validation schemas`
7. `feat: implement onboarding api endpoint`
8. `feat: redirect to dashboard after onboarding`

---

## FASE 5: AI Integration (Job Analysis) 🤖
**Owner:** Subagent #1  
**Branch:** `feature/ai-job-analysis`  
**Duración Estimada:** 2-3 horas  
**Dependencia:** FASE 2 completada

### Objetivos
- Integración con Claude API (Anthropic)
- Prompt engineering para análisis de ofertas
- Extracción estructurada de requisitos
- Match score con perfil usuario

### Entregables
- [ ] `src/ai/client.ts` (Anthropic SDK setup)
- [ ] `src/ai/prompts/analyze-job.ts` (template)
- [ ] `src/ai/prompts/generate-summary.ts`
- [ ] Función: `analyzeJobOffer(offerText, userProfile)`
- [ ] Función: `calculateMatchScore(requirements, userSkills)`
- [ ] API endpoint: `POST /api/analyze-job`
- [ ] Tests con mock responses
- [ ] Rate limiting + error handling

### Commits Planificados
1. `feat: setup anthropic sdk client`
2. `feat: create job analysis prompt template`
3. `feat: implement analyze job offer function`
4. `feat: add match score calculation logic`
5. `feat: create api endpoint for job analysis`
6. `test: add tests with mock ai responses`
7. `feat: implement rate limiting and error handling`

---

## FASE 6: Portfolio Generator 🎯
**Owner:** Subagent #2  
**Branch:** `feature/portfolio-generator`  
**Duración Estimada:** 3-4 horas  
**Dependencia:** FASE 3 + FASE 5 completadas

### Objetivos
- Página dinámica de portfolio personalizado
- Layout adaptativo según datos analizados
- Shortcode generation + routing
- SEO meta tags dinámicos

### Entregables
- [ ] `/apply/[shortcode].astro` (dynamic route)
- [ ] Componente: Hero section (headline adaptado)
- [ ] Componente: "Why I'm a fit" bullets
- [ ] Componente: Experience timeline (filtrada)
- [ ] Componente: Projects showcase (priorizados)
- [ ] Componente: CTA section (download CV + contact)
- [ ] Función: `generateShortcode(jobId)`
- [ ] API: `POST /api/generate-portfolio`
- [ ] SEO: Meta tags + Open Graph

### Commits Planificados
1. `feat: create dynamic portfolio route`
2. `feat: implement hero section component`
3. `feat: add why im a fit section`
4. `feat: create experience timeline component`
5. `feat: implement projects showcase`
6. `feat: add cta section with download`
7. `feat: create shortcode generation logic`
8. `feat: implement portfolio generation api`
9. `feat: add seo meta tags and open graph`

---

## FASE 7: CV PDF Generator 📄
**Owner:** Subagent #3  
**Branch:** `feature/cv-pdf-generator`  
**Duración Estimada:** 2-3 horas  
**Dependencia:** FASE 5 completada

### Objetivos
- Template HTML para CV profesional
- Generación PDF con Playwright
- Download endpoint
- ATS-friendly formatting

### Entregables
- [ ] `src/templates/cv-template.html`
- [ ] CSS print-optimized
- [ ] Función: `generateCVHTML(userData, jobAnalysis)`
- [ ] Función: `htmlToPDF(html)` con Playwright
- [ ] API: `GET /api/cv/[shortcode].pdf`
- [ ] Storage: `public/generated/cvs/[shortcode].pdf`
- [ ] Tests de generación

### Commits Planificados
1. `feat: create cv html template`
2. `style: add print optimized css`
3. `feat: implement cv html generation function`
4. `feat: add playwright pdf generation`
5. `feat: create cv download api endpoint`
6. `feat: implement pdf storage system`
7. `test: add cv generation tests`

---

## FASE 8: Dashboard & Management 📊
**Owner:** Subagent #4  
**Branch:** `feature/dashboard`  
**Duración Estimada:** 2-3 horas  
**Dependencia:** FASE 4 + FASE 6 completadas

### Objetivos
- Dashboard principal con tabla de candidaturas
- CRUD operations (edit, delete)
- Estado tracking (draft, sent, interview, etc.)
- Quick actions (copy link, download CV)

### Entregables
- [ ] `/dashboard` page
- [ ] Tabla: Jobs list con filtros
- [ ] Modal: Ver/editar detalles job
- [ ] Botones: Copy shortlink, Download CV, Delete
- [ ] Select: Estado tracking dropdown
- [ ] API: `PUT /api/jobs/[id]`, `DELETE /api/jobs/[id]`
- [ ] Empty state (sin candidaturas)
- [ ] Search + filtros básicos

### Commits Planificados
1. `feat: create dashboard page layout`
2. `feat: implement jobs table with data`
3. `feat: add view edit job modal`
4. `feat: create quick actions buttons`
5. `feat: implement status tracking dropdown`
6. `feat: add update and delete api endpoints`
7. `feat: create empty state component`
8. `feat: add search and basic filters`

---

## FASE 9: Integration & Testing ✅
**Owner:** Todos los subagents  
**Branch:** `develop`  
**Duración Estimada:** 2-3 horas  
**Dependencia:** FASES 1-8 completadas

### Objetivos
- Merge de todas las feature branches
- Resolución de conflictos
- Tests end-to-end (Playwright)
- Smoke testing manual
- Bug fixes críticos

### Entregables
- [ ] Merge `feature/*` → `develop`
- [ ] Resolución de conflictos
- [ ] Tests e2e: Onboarding flow completo
- [ ] Tests e2e: Job analysis → Portfolio → CV
- [ ] Tests e2e: Dashboard CRUD
- [ ] Fix bugs encontrados
- [ ] Performance check (Lighthouse)
- [ ] Docs actualizadas (README, CHANGELOG)

### Commits Planificados
1. `merge: integrate all feature branches into develop`
2. `fix: resolve merge conflicts`
3. `test: add end to end onboarding flow test`
4. `test: add complete job to cv generation test`
5. `test: add dashboard crud operations test`
6. `fix: address bugs found in testing`
7. `perf: optimize performance issues`
8. `docs: update readme and changelog`

---

## FASE 10: Polish & Release 🚀
**Owner:** Lead (tú revisas)  
**Branch:** `develop` → `main`  
**Duración Estimada:** 1-2 horas

### Objetivos
- Últimos ajustes de UI
- Review completo de código
- Preparar release v0.1.0
- Merge a `main`

### Entregables
- [ ] UI polish (spacing, colors, micro-interactions)
- [ ] Code review (eliminar TODOs, console.logs)
- [ ] Version bump (package.json → 0.1.0)
- [ ] CHANGELOG.md generado
- [ ] Tag: `v0.1.0`
- [ ] Merge `develop` → `main`
- [ ] Deploy instructions (opcional)

### Commits Planificados
1. `style: final ui polish and adjustments`
2. `refactor: code cleanup and remove todos`
3. `chore: bump version to 0.1.0`
4. `docs: generate changelog for v0.1.0`
5. `release: merge develop to main for v0.1.0`

---

## Cronograma Estimado

| Fase | Duración | Inicio | Fin | Status |
|------|----------|--------|-----|--------|
| 1. Setup & Infrastructure | 2-3h | Day 1 | Day 1 | ✅ Complete |
| 2. Database Schema | 1-2h | Day 1 | Day 1 | 🟡 Pending |
| 3. UI Components | 2-3h | Day 1 | Day 2 | 🟡 Pending |
| 4. Onboarding Flow | 3-4h | Day 2 | Day 2 | 🟡 Pending |
| 5. AI Integration | 2-3h | Day 2 | Day 2 | 🟡 Pending |
| 6. Portfolio Generator | 3-4h | Day 2 | Day 3 | 🟡 Pending |
| 7. CV PDF Generator | 2-3h | Day 3 | Day 3 | 🟡 Pending |
| 8. Dashboard | 2-3h | Day 3 | Day 3 | 🟡 Pending |
| 9. Integration & Testing | 2-3h | Day 3 | Day 4 | 🟡 Pending |
| 10. Polish & Release | 1-2h | Day 4 | Day 4 | 🟡 Pending |

**Total Estimado:** 20-30 horas de desarrollo (con paralelización: ~3-4 días)

---

## Estrategia de Subagents

### Distribución Inicial
- **Subagent #1:** FASE 1 → FASE 5
- **Subagent #2:** FASE 2 → FASE 6
- **Subagent #3:** FASE 3 → FASE 7
- **Subagent #4:** FASE 4 → FASE 8

### Handoffs
Cuando un subagent termina su fase asignada, reporta y se asigna a la siguiente fase disponible según dependencias.

### Comunicación
- Cada subagent actualiza su archivo `.planning/phase-X.md` al completar tasks
- Commits pusheados a sus respectivas feature branches
- Notificación al completar fase

---

**Plan Creado:** 2026-01-29  
**Última Actualización:** 2026-01-29  
**Status:** En Ejecución
