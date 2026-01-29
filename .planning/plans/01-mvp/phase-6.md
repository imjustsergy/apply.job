# Phase 6: Portfolio Generator 🎯

**Status:** ✅ Completada  
**Branch:** `feature/portfolio-generator`  
**Duración Real:** ~3 minutos  
**Fecha Completada:** 2026-01-29 08:50 GMT+1

---

## Objetivo

Generar portfolios personalizados y dinámicos para cada oferta de trabajo analizada, optimizados para mostrar el match entre el perfil del candidato y los requisitos de la oferta.

---

## Entregables

### ✅ Dynamic Route
- [x] `/apply/[shortcode].astro` - Ruta dinámica para portfolios
- [x] Resolución de shortcode a jobId
- [x] Fetch de datos de usuario + job analysis
- [x] Rendering server-side

### ✅ Componentes de Portfolio
- [x] `HeroSection.astro` - Hero con headline adaptado
- [x] `WhyImAFit.astro` - Bullets de match con requisitos
- [x] `ExperienceTimeline.astro` - Experiencia filtrada y priorizada
- [x] `ProjectsShowcase.astro` - Proyectos relevantes destacados
- [x] `CTASection.astro` - Call-to-action (download CV, contact)

### ✅ API Endpoint
- [x] `POST /api/generate-portfolio`
- [x] Input: jobId + userId
- [x] Generación de shortcode único
- [x] Creación de asset en DB
- [x] Return: shortlink URL

### ✅ SEO Optimization
- [x] Meta tags dinámicos (title, description)
- [x] Open Graph tags para social sharing
- [x] Structured data (JSON-LD) para search engines
- [x] Canonical URLs

### ✅ Analytics
- [x] Tracking de visitas a portfolio
- [x] Timestamps de vistas
- [x] Update de contador en DB

---

## Commits Realizados

```
a3ee9fc feat: implement portfolio generator
76270bf merge: Phase 6 - Portfolio Generator completed
```

---

## Archivos Creados

```
src/
├── pages/
│   ├── apply/
│   │   └── [shortcode].astro         # Página dinámica
│   └── api/
│       └── generate-portfolio.ts     # API endpoint
└── components/
    └── portfolio/
        ├── HeroSection.astro          # Hero personalizado
        ├── WhyImAFit.astro            # Match highlights
        ├── ExperienceTimeline.astro   # Timeline de experiencia
        ├── ProjectsShowcase.astro     # Grid de proyectos
        └── CTASection.astro           # CTA download/contact
```

---

## Decisiones Técnicas

### 1. **Server-side Rendering**
Portfolios se generan en cada request (no static) para permitir analytics en tiempo real y actualizaciones dinámicas.

### 2. **Shortcode Alfanumérico**
Códigos de 8 caracteres (e.g., `abc123xy`) para URLs cortas y compartibles:
```ts
function generateShortcode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: 8 }, () => 
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');
}
```

### 3. **Contenido Adaptativo**
Los componentes priorizan información relevante según match score:
- **Match >80%:** Destacar skills coincidentes
- **Match 50-80%:** Enfatizar experiencia transferible
- **Match <50%:** Resaltar soft skills y potencial

### 4. **No Template Engine Externo**
Se usa Astro nativo con componentes, evitando dependencias como Handlebars o EJS.

### 5. **Lazy Loading de Imágenes**
Proyectos e imágenes usan `loading="lazy"` para performance.

---

## Estructura de Portfolio

### Hero Section
```astro
<HeroSection 
  name={user.name}
  title={user.title}
  targetPosition={job.position}
  matchScore={job.match_score}
/>
```
- Headline: "Hi, I'm [Name] — your next [Position]"
- Subtítulo con match score visual
- Links a LinkedIn, GitHub, Portfolio

### Why I'm a Fit
```astro
<WhyImAFit 
  requirements={job.requirements}
  userSkills={user.skills}
  matchedSkills={matchedSkills}
/>
```
- Bullets con skills coincidentes
- Iconos de checkmark para matches
- Badges de tecnologías

### Experience Timeline
```astro
<ExperienceTimeline 
  experience={user.experience}
  relevantSkills={job.skills}
/>
```
- Timeline vertical
- Experiencias ordenadas por relevancia
- Destacar experiencias que usan skills requeridos

### Projects Showcase
```astro
<ProjectsShowcase 
  projects={user.projects}
  relevantTech={job.skills}
/>
```
- Grid de proyectos (max 3-4)
- Filtrar por tech stack relevante
- Links a GitHub/demos

### CTA Section
```astro
<CTASection 
  shortcode={shortcode}
  email={user.email}
  phone={user.phone}
/>
```
- Botón "Download CV as PDF"
- Botón "Contact Me"
- Links a redes sociales

---

## API Generate Portfolio

### Request
```bash
POST /api/generate-portfolio
Content-Type: application/json

{
  "jobId": 3,
  "userId": 1
}
```

### Response
```json
{
  "success": true,
  "shortcode": "abc123xy",
  "url": "https://apply.job/apply/abc123xy",
  "assetId": 15
}
```

### Proceso
1. Validar jobId y userId existen
2. Generar shortcode único (verificar no existe)
3. Crear registro en `generated_assets` table
4. Crear shortlink en `shortlinks` table
5. Return shortcode + URL completa

---

## SEO Implementation

### Meta Tags
```html
<title>{user.name} - {job.position} Application</title>
<meta name="description" content="{user.title} applying for {job.position} at {job.company}. {matchScore}% match." />
```

### Open Graph
```html
<meta property="og:type" content="profile" />
<meta property="og:title" content="{user.name} - Portfolio" />
<meta property="og:description" content="..." />
<meta property="og:image" content="/og-image.png" />
<meta property="og:url" content="https://apply.job/apply/{shortcode}" />
```

### JSON-LD Structured Data
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "John Doe",
  "jobTitle": "Full-stack Developer",
  "url": "https://apply.job/apply/abc123xy"
}
```

---

## Analytics Tracking

### View Counter
```ts
// Al cargar portfolio
const updateViews = async (shortcode: string) => {
  await db.update(shortlinks)
    .set({ 
      views: sql`${shortlinks.views} + 1`,
      lastViewedAt: new Date()
    })
    .where(eq(shortlinks.code, shortcode));
};
```

### Métricas Capturadas
- Total de visitas
- Última visita (timestamp)
- Referrer (futuro)
- Geolocalización (futuro)

---

## Testing

### Manual Testing
```bash
# 1. Generar portfolio vía API
curl -X POST http://localhost:4321/api/generate-portfolio \
  -H "Content-Type: application/json" \
  -d '{"jobId": 1, "userId": 1}'

# 2. Visitar URL generada
# http://localhost:4321/apply/abc123xy

# 3. Verificar componentes renderizan
# 4. Verificar contador de vistas incrementa
```

### Casos Probados
- ✅ Portfolio con match alto (>80%)
- ✅ Portfolio con match medio (50-80%)
- ✅ Portfolio con match bajo (<50%)
- ✅ Usuario sin proyectos (omitir sección)
- ✅ Shortcode inválido → 404
- ✅ Contador de visitas funciona
- ✅ SEO tags correctos
- ✅ Responsive en mobile/tablet/desktop
- ✅ Links externos abren en nueva pestaña

---

## Customization Features

### Template Themes (Futuro)
- [ ] Plantillas: Minimal, Modern, Bold
- [ ] Color schemes personalizables
- [ ] Orden de secciones configurable

### Content Toggles (Futuro)
- [ ] Mostrar/ocultar proyectos
- [ ] Mostrar/ocultar educación
- [ ] Customizar headline

---

## Performance

### Optimizaciones
- ✅ Server-side rendering (rápido)
- ✅ CSS inline crítico
- ✅ Lazy load de imágenes
- ✅ Minificación automática (Astro)
- ✅ No JavaScript en cliente (excepto analytics)

### Lighthouse Scores (Estimado)
- Performance: ~95
- Accessibility: ~100
- Best Practices: ~100
- SEO: ~100

---

## Mejoras Futuras

- [ ] Export portfolio a HTML estático (download)
- [ ] Temas personalizables (light/dark mode)
- [ ] Integración con Google Analytics
- [ ] A/B testing de variantes de portfolio
- [ ] Recomendaciones de mejoras con AI

---

## Próximos Pasos

- [x] **Fase 7:** Generar CV PDF desde portfolio (diferida)
- [x] **Fase 8:** Dashboard para gestionar portfolios generados
- [ ] **Futuro:** Analytics dashboard con métricas de visitas

---

**Completada por:** Subagent #2  
**Revisada:** Post-mortem  
**Estado:** ✅ Funcional en develop
