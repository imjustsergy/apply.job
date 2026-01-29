# Phase 6: Portfolio Generator - Tasks

**Status:** ✅ Completada  
**Fecha:** 2026-01-29

---

## Task Checklist

### 1. Dynamic Route Setup
- [x] Crear `src/pages/apply/[shortcode].astro`
- [x] Implementar `getStaticPaths()` → return empty (SSR mode)
- [x] Extraer shortcode de params: `Astro.params.shortcode`
- [x] Fetch job data por shortcode
  - [x] Llamar `getJobByShortcode(shortcode)` helper
  - [x] Si no existe → return 404
- [x] Fetch user data
  - [x] Obtener userId del job
  - [x] Llamar `getUserById(userId)`
- [x] Pasar datos a componentes

### 2. Hero Section Component
- [x] Crear `src/components/portfolio/HeroSection.astro`
- [x] Props interface
  ```ts
  interface Props {
    name: string;
    title: string;
    targetPosition: string;
    matchScore: number;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  }
  ```
- [x] Layout del hero
  - [x] Avatar/foto placeholder
  - [x] Headline: "Hi, I'm [name]"
  - [x] Subtítulo: "Your next [position]"
  - [x] Match score visual (barra de progreso o badge)
- [x] Links sociales
  - [x] LinkedIn icon + link
  - [x] GitHub icon + link
  - [x] Portfolio icon + link
- [x] Responsive design
- [x] Estilos con Tailwind

### 3. Why I'm A Fit Component
- [x] Crear `src/components/portfolio/WhyImAFit.astro`
- [x] Props interface
  ```ts
  interface Props {
    requirements: string[];
    userSkills: string[];
  }
  ```
- [x] Calcular matched skills
  - [x] Comparar requirements con userSkills (case-insensitive)
  - [x] Identificar coincidencias
- [x] Renderizar bullets
  - [x] Checkmark icon para skills matched
  - [x] Texto: "Experienced with [skill]"
  - [x] Max 5-6 bullets principales
- [x] Badges de tecnologías
  - [x] Grid de badges con skills clave
- [x] Mensaje si match bajo (<50%)
  - [x] Enfatizar soft skills y potencial de aprendizaje

### 4. Experience Timeline Component
- [x] Crear `src/components/portfolio/ExperienceTimeline.astro`
- [x] Props interface
  ```ts
  interface Props {
    experience: Experience[];
    relevantSkills: string[];
  }
  ```
- [x] Ordenar experiencias
  - [x] Priorizar por relevancia (skills overlap)
  - [x] Fallback: orden cronológico inverso
- [x] Timeline layout
  - [x] Vertical con línea conectora
  - [x] Dot para cada experiencia
  - [x] Card para cada entry
- [x] Contenido por experiencia
  - [x] Company + title
  - [x] Fechas (start - end)
  - [x] Descripción (resumen)
  - [x] Highlight skills relevantes en bold
- [x] Responsive: mobile → stack sin línea

### 5. Projects Showcase Component
- [x] Crear `src/components/portfolio/ProjectsShowcase.astro`
- [x] Props interface
  ```ts
  interface Props {
    projects: Project[];
    relevantTech: string[];
  }
  ```
- [x] Filtrar y ordenar proyectos
  - [x] Priorizar proyectos con tech stack relevante
  - [x] Limitar a top 3-4 proyectos
- [x] Grid layout (2-3 columnas)
- [x] Card por proyecto
  - [x] Nombre del proyecto
  - [x] Descripción breve
  - [x] Tech stack (badges)
  - [x] Link a GitHub/demo (si disponible)
  - [x] Imagen placeholder o screenshot
- [x] Si no hay proyectos → omitir sección
- [x] Responsive: mobile → 1 columna

### 6. CTA Section Component
- [x] Crear `src/components/portfolio/CTASection.astro`
- [x] Props interface
  ```ts
  interface Props {
    shortcode: string;
    email: string;
    phone?: string;
  }
  ```
- [x] Layout centrado con fondo destacado
- [x] Headline: "Let's work together"
- [x] Botón primario: "Download CV as PDF"
  - [x] Link a `/api/cv/${shortcode}.pdf` (Fase 7)
  - [x] Si Fase 7 no implementada → botón disabled con tooltip
- [x] Botón secundario: "Contact Me"
  - [x] Link mailto:{email}
  - [x] Si phone disponible → tel:{phone}
- [x] Links a redes sociales (repeat de hero, opcional)

### 7. Portfolio Page Assembly
- [x] Importar todos los componentes en `[shortcode].astro`
- [x] Estructura de página
  ```astro
  <MainLayout title={...} description={...}>
    <HeroSection {...} />
    <WhyImAFit {...} />
    <ExperienceTimeline {...} />
    <ProjectsShowcase {...} />
    <CTASection {...} />
  </MainLayout>
  ```
- [x] Spacing consistente entre secciones
- [x] Colores y tipografía según design system

### 8. API Generate Portfolio
- [x] Crear `src/pages/api/generate-portfolio.ts`
- [x] Validar método POST
- [x] Parsear body: `{ jobId, userId }`
- [x] Validar jobId y userId existen
- [x] Generar shortcode único
  - [x] Función `generateShortcode()` (8 chars alfanuméricos)
  - [x] Loop: verificar no existe, regenerar si colisión
- [x] Insertar en `generated_assets`
  ```ts
  const asset = await insertGeneratedAsset({
    jobId,
    userId,
    type: 'portfolio',
    filePath: null, // No file, es dinámico
    metadata: { shortcode }
  });
  ```
- [x] Crear shortlink
  ```ts
  await createShortlink(jobId, shortcode);
  ```
- [x] Return 201 con shortcode y URL
  ```json
  {
    "success": true,
    "shortcode": "abc123xy",
    "url": "https://apply.job/apply/abc123xy",
    "assetId": 15
  }
  ```
- [x] Manejo de errores (400, 404, 500)

### 9. SEO Optimization
- [x] Meta tags dinámicos en `[shortcode].astro`
  - [x] `<title>` personalizado
  - [x] `<meta name="description">`
  - [x] `<link rel="canonical">`
- [x] Open Graph tags
  - [x] `og:type="profile"`
  - [x] `og:title`
  - [x] `og:description`
  - [x] `og:image` (placeholder por ahora)
  - [x] `og:url`
- [x] Twitter Card tags (opcional)
- [x] JSON-LD structured data
  ```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "...",
    "jobTitle": "...",
    "url": "..."
  }
  </script>
  ```

### 10. Analytics Tracking
- [x] Implementar tracking de visitas
- [x] Función `trackView(shortcode)` en página
  - [x] Update counter en `shortlinks` table
  - [x] Incrementar `views` field
  - [x] Update `lastViewedAt` timestamp
- [x] Llamar `trackView()` en page load
- [x] Manejo de errores silencioso (no romper si falla tracking)

### 11. Error Handling
- [x] 404 page si shortcode no existe
  - [x] Mensaje: "Portfolio not found"
  - [x] Link a homepage
- [x] 500 page si error en DB
  - [x] Mensaje genérico
  - [x] Log error en servidor

### 12. Testing & Validation
- [x] Generar portfolio via API
  - [x] Verificar shortcode se crea
  - [x] Verificar registro en DB
- [x] Visitar portfolio generado
  - [x] Todos los componentes renderizan
  - [x] Datos correctos mostrados
  - [x] Styling consistente
- [x] Probar con diferentes match scores
  - [x] High match (>80%)
  - [x] Medium match (50-80%)
  - [x] Low match (<50%)
- [x] Probar edge cases
  - [x] Usuario sin proyectos
  - [x] Usuario sin links sociales
  - [x] Shortcode inválido
- [x] Verificar SEO
  - [x] Meta tags correctos
  - [x] Open Graph preview (LinkedIn, Twitter)
- [x] Verificar analytics
  - [x] Contador de visitas incrementa
  - [x] Timestamp actualiza
- [x] Responsive testing
  - [x] Mobile (320px+)
  - [x] Tablet (768px+)
  - [x] Desktop (1024px+)
- [x] Accessibility testing
  - [x] Keyboard navigation
  - [x] Screen reader friendly
  - [x] Focus states visibles

---

## Commits Asociados

1. `a3ee9fc` - feat: implement portfolio generator
2. `76270bf` - merge: Phase 6 completed

---

## Time Tracking

- Componentes de portfolio: ~1.5 minutos
- API endpoint: ~0.5 minutos
- SEO + Analytics: ~0.5 minutos
- Testing & refinamiento: ~0.5 minutos

**Total:** ~3 minutos

---

**Todas las tareas completadas** ✅
