# Phase 4: Onboarding Flow - Tasks

**Status:** ✅ Completada  
**Fecha:** 2026-01-29

---

## Task Checklist

### 1. Validación con Zod
- [x] Crear `src/lib/validations.ts`
- [x] Definir `personalInfoSchema`
  - [x] name, email, phone, location
  - [x] title, summary, linkedin, github, portfolio
- [x] Definir `experienceSchema` (array)
  - [x] company, title, startDate, endDate, description
- [x] Definir `skillsSchema` (array de strings)
- [x] Definir `educationSchema` (array)
  - [x] institution, degree, fieldOfStudy, startDate, endDate
- [x] Definir `projectsSchema` (array)
  - [x] name, description, url, techStack
- [x] Definir `socialLinksSchema`
  - [x] linkedin, github, portfolio, twitter (todos opcionales)
- [x] Combinar en `onboardingSchema` completo
- [x] Exportar tipos TypeScript desde schemas

### 2. Onboarding Page Setup
- [x] Crear `src/pages/onboarding.astro`
- [x] Importar MainLayout
- [x] Agregar title y meta tags
- [x] Importar OnboardingForm component
- [x] Configurar client:load directive

### 3. OnboardingForm Component (React)
- [x] Crear `src/components/onboarding/OnboardingForm.tsx`
- [x] Definir estado inicial
  - [x] currentStep (1-5)
  - [x] formData con todos los campos
  - [x] errors object
  - [x] isSubmitting boolean
- [x] Implementar navegación entre steps
  - [x] handleNext()
  - [x] handleBack()
  - [x] handleSubmit()
- [x] Implementar validación por step
  - [x] validateStep1()
  - [x] validateStep2()
  - [x] validateStep3()
  - [x] validateStep4()
  - [x] validateStep5()

### 4. Step 1: Personal Info
- [x] Diseñar layout del formulario
- [x] Inputs para datos básicos
  - [x] Name (Input)
  - [x] Email (Input type="email")
  - [x] Phone (Input type="tel", optional)
  - [x] Location (Input)
- [x] Inputs profesionales
  - [x] Title (Input)
  - [x] Summary (Textarea)
  - [x] LinkedIn URL (Input, optional)
  - [x] GitHub URL (Input, optional)
  - [x] Portfolio URL (Input, optional)
- [x] Botón "Next" con validación
- [x] Mostrar errores de validación

### 5. Step 2: Experience
- [x] State para array de experiences
- [x] Formulario para cada experiencia
  - [x] Company (Input)
  - [x] Title (Input)
  - [x] Start Date (Input type="month")
  - [x] End Date (Input type="month", optional)
  - [x] Description (Textarea)
- [x] Botón "Add Experience"
- [x] Botón "Remove" para cada item
- [x] Validación: al menos 1 experiencia
- [x] Botones "Back" y "Next"

### 6. Step 3: Skills
- [x] State para array de skills (strings)
- [x] Input para nuevo skill
- [x] Botón "Add Skill"
- [x] Lista de skills agregados como tags
- [x] Botón "Remove" en cada tag
- [x] Validación: mínimo 3 skills
- [x] Sugerencias de skills comunes (opcional, UX)
- [x] Botones "Back" y "Next"

### 7. Step 4: Education
- [x] State para array de education items
- [x] Formulario para cada título
  - [x] Institution (Input)
  - [x] Degree (Input)
  - [x] Field of Study (Input)
  - [x] Start Date (Input type="month")
  - [x] End Date (Input type="month", optional)
- [x] Botón "Add Education"
- [x] Botón "Remove" para cada item
- [x] Validación: al menos 1 título educativo
- [x] Botones "Back" y "Next"

### 8. Step 5: Projects & Social Links
- [x] State para array de projects
- [x] Formulario para cada proyecto
  - [x] Name (Input)
  - [x] Description (Textarea)
  - [x] URL (Input type="url", optional)
  - [x] Tech Stack (multi-input, array)
- [x] Botón "Add Project"
- [x] Botón "Remove" para cada proyecto
- [x] Inputs para social links
  - [x] Twitter URL (optional)
- [x] Botón "Submit" (en vez de "Next")
- [x] Loading state al enviar

### 9. Stepper/Progress Indicator
- [x] Componente visual de progreso (1/5, 2/5, etc.)
- [x] Highlight del step actual
- [x] Mostrar steps completados con checkmark
- [x] Responsive en mobile

### 10. API Endpoint
- [x] Crear `src/pages/api/onboarding.ts`
- [x] Validar método POST
- [x] Parsear body JSON
- [x] Validar datos con `onboardingSchema.safeParse()`
- [x] Si validación falla → return 400 con errores
- [x] Si validación pasa → insertar usuario en DB
  - [x] Llamar `insertUser()` helper
  - [x] Transformar datos al formato de schema DB
- [x] Return 201 con userId creado
- [x] Manejo de errores (try/catch)
- [x] Return 500 si falla DB

### 11. Client-side Submit
- [x] Función handleSubmit() en OnboardingForm
- [x] Combinar todos los datos de steps
- [x] Validación final con onboardingSchema
- [x] POST a `/api/onboarding` con fetch
- [x] Manejo de loading state
- [x] Manejo de errores de red
- [x] Redirección a `/dashboard` si exitoso
- [x] Mostrar error si falla

### 12. UX Enhancements
- [x] Prevenir submit de form con Enter
- [x] Auto-focus en primer input de cada step
- [x] Scroll to top al cambiar de step
- [x] Animaciones suaves entre steps (opcional)
- [x] Confirmation dialog si usuario sale sin completar (opcional)

### 13. Testing & Debugging
- [x] Probar flujo completo con datos válidos
- [x] Probar validación en cada step
- [x] Probar agregar/eliminar items dinámicos
- [x] Probar navegación Back/Next
- [x] Verificar datos se guardan correctamente en DB
- [x] Verificar redirección funciona
- [x] Probar manejo de errores de API
- [x] Verificar responsive en mobile
- [x] Verificar accesibilidad con teclado

---

## Commits Asociados

1. `8e159cd` - feat: implement complete onboarding flow
2. `408e72a` - merge: Phase 4 completed

---

## Time Tracking

- Validación Zod: ~0.5 minutos
- Componente React setup: ~0.5 minutos
- Steps 1-5 implementación: ~2.5 minutos
- API endpoint: ~0.5 minutos
- Testing & refinamiento: ~1 minuto

**Total:** ~5 minutos

---

**Todas las tareas completadas** ✅
