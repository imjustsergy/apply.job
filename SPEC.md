# SPEC.md - apply.job

## Descripción

**apply.job** es una aplicación web moderna y minimalista que automatiza la generación de portfolios personalizados y CVs adaptados a ofertas de trabajo específicas mediante IA.

## Stack Tecnológico

### Core
- **Runtime:** Bun 1.1+
- **Framework:** Astro 4.x (SSR + Static)
- **Styling:** Tailwind CSS 3.x
- **UI Library:** Radix UI primitives (headless)
- **Icons:** Lucide Icons
- **Animations:** Framer Motion / Motion One

### Backend & Data
- **Database:** SQLite (local-first) + Turso (opcional sync)
- **ORM:** Drizzle ORM
- **AI/LLM:** Anthropic Claude API (prompt engineering)
- **File Storage:** Local filesystem + optional S3-compatible
- **PDF Generation:** Puppeteer / Playwright

### Development
- **Type Safety:** TypeScript 5.x strict mode
- **Code Quality:** Biome (linter + formatter)
- **Testing:** Vitest + Playwright
- **Git Workflow:** Gitflow (main, develop, feature/*, hotfix/*)

## Arquitectura

### Estructura del Proyecto
```
apply.job/
├── src/
│   ├── components/       # UI components (Astro + React islands)
│   ├── layouts/          # Page layouts
│   ├── pages/            # Routes (Astro pages)
│   ├── lib/              # Utilities, helpers
│   ├── db/               # Database schema + migrations
│   ├── ai/               # AI prompt templates + logic
│   └── styles/           # Global styles + Tailwind config
├── public/               # Static assets
├── .planning/            # Development planning docs
└── docs/                 # User documentation
```

## Funcionalidad Principal

### 1. Onboarding (Setup Inicial)
**Input:** Formulario multi-step
- Datos personales (nombre, email, teléfono, ubicación)
- Experiencia profesional (empresas, roles, fechas, logros)
- Skills técnicas + blandas (tags con auto-complete)
- Educación (títulos, instituciones, fechas)
- Proyectos destacados (nombre, descripción, tech stack, links)
- Links sociales (LinkedIn, GitHub, portfolio personal)

**Output:** Perfil base almacenado localmente (SQLite)

### 2. Análisis de Oferta
**Input:** Usuario pega texto de oferta de trabajo (libre)

**Procesamiento IA:**
- Extracción de requisitos técnicos (skills, experiencia, idiomas)
- Identificación de keywords críticas
- Análisis de cultura/valores empresa (si disponible)
- Matching con perfil del usuario (score de compatibilidad)

**Output:** Estructura de datos procesada + recomendaciones

### 3. Generación de Assets

#### a) Portfolio Landing Personalizado
- **URL:** `apply.job/{shortcode}` (e.g., `apply.job/acme-dev-2024`)
- **Contenido:**
  - Hero con headline adaptado a la oferta
  - Sección "Why I'm a fit" (bullets con skills relevantes)
  - Experiencia destacada (filtrada según match)
  - Proyectos relevantes (priorizados según tech stack)
  - CTA: "Download Custom CV" + "Contact Me"
- **Estilo:** Minimalista, profesional, responsive
- **Tech:** Astro SSG (pre-rendered) + React islands para interactividad

#### b) CV Personalizado (PDF)
- **Formato:** A4, profesional, ATS-friendly
- **Secciones:**
  - Header: Datos contacto + links
  - Summary: Párrafo adaptado a la oferta (generado por IA)
  - Experience: Roles + logros destacados (priorizados)
  - Skills: Lista filtrada según relevancia
  - Projects: Top 2-3 proyectos relevantes
  - Education
- **Generación:** HTML → PDF (Playwright/Puppeteer)
- **Descarga:** Directa desde landing

#### c) Shortlink
- **Generación:** Hash corto (6-8 chars) basado en job_id
- **Almacenamiento:** SQLite (job_id → shortcode mapping)
- **Compartible:** Copiable + QR code opcional

### 4. Gestión de Candidaturas
- Dashboard para ver todas las ofertas procesadas
- Tabla: Empresa | Puesto | Fecha | Shortlink | Actions
- Actions: Ver landing, descargar CV, editar, eliminar
- Estado tracking: Draft | Sent | Interview | Rejected | Offer

## Características Clave

### Técnicas
- ✨ **AI-Powered:** Análisis inteligente de ofertas + generación de contenido
- 🚀 **Performance:** Astro SSG + minimal JS (< 50KB hydrated)
- 🎯 **Local-First:** SQLite embebido, sin dependencias cloud obligatorias
- 🔐 **Privacy:** Datos del usuario nunca salen del dispositivo (excepto AI API)
- 📱 **Responsive:** Mobile-first design
- 🌐 **i18n Ready:** Preparado para multi-idioma (ES/EN inicial)

### UX
- 🎨 **UI Minimalista:** Inspiración en Linear/Vercel
- ⚡ **Fast UX:** Feedback instantáneo, sin loaders innecesarios
- ♿ **Accessible:** WCAG 2.1 AA compliance
- 🎭 **Micro-interactions:** Smooth animations (no over-animated)
- 📊 **Data Visualization:** Gráficos simples de match score

## Flujo de Usuario

1. **First Time:** Onboarding → Crear perfil base
2. **Nueva Oferta:** Pegar texto → IA analiza → Preview portfolio + CV
3. **Ajustes (opcional):** Editar secciones manualmente → Regenerar
4. **Publicar:** Generar shortlink → Copiar URL + descargar CV
5. **Aplicar:** Usar shortlink en email/LinkedIn + adjuntar CV
6. **Track:** Marcar estado en dashboard

## Requisitos No Funcionales

### Performance
- First Contentful Paint (FCP): < 1s
- Time to Interactive (TTI): < 2s
- Lighthouse Score: > 95

### Security
- Input sanitization (XSS prevention)
- Rate limiting en API calls
- API keys en variables de entorno
- No exposición de datos sensibles en client

### Escalabilidad (Futuro)
- Opcional: Deploy en Vercel/Cloudflare
- Opcional: Multi-user con auth (Clerk/Auth.js)
- Opcional: Sync cross-device (Turso DB)

## Roadmap

### v0.1.0 - MVP (Core Functionality)
- [ ] Onboarding form + almacenamiento local
- [ ] Análisis de oferta con IA
- [ ] Generación portfolio landing (básico)
- [ ] Generación CV PDF
- [ ] Sistema de shortlinks

### v0.2.0 - Enhanced UX
- [ ] Dashboard candidaturas
- [ ] Edición manual de portfolio/CV
- [ ] Preview antes de publicar
- [ ] Templates UI variados

### v0.3.0 - Advanced Features
- [ ] Multi-idioma (i18n)
- [ ] Export a otros formatos (DOCX, JSON)
- [ ] Integración con LinkedIn API (auto-fill)
- [ ] Analytics de shortlinks (views, clicks)

### v1.0.0 - Production Ready
- [ ] Tests completos (unit + e2e)
- [ ] Docs de usuario
- [ ] Deploy guide
- [ ] Performance optimizations

---

**Versión:** 0.1.0  
**Estado:** En Desarrollo  
**Última Actualización:** 2026-01-29
