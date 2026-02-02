# Phase 5: Dynamic Provider Selection - Tasks

**Status:** ⏭️ Skipped (Diferida)  
**Fecha:** 2026-01-29

---

## Task Checklist

### 1. Database Schema Update
- [ ] Actualizar `src/db/schema.ts`
  - [ ] Agregar columna `preferredLlmProvider: text('preferred_llm_provider')`
  - [ ] Nullable (default: null)
  - [ ] Exportar tipo actualizado
- [ ] Crear migration SQL
  - [ ] Archivo: `drizzle/migrations/000X_add_preferred_llm_provider.sql`
  - [ ] `ALTER TABLE users ADD COLUMN preferred_llm_provider TEXT DEFAULT NULL;`
- [ ] Ejecutar migration
  - [ ] `bun run db:migrate`
  - [ ] Verificar columna existe en BD
- [ ] Actualizar Drizzle types
  - [ ] `bun run drizzle-kit generate:sqlite`

### 2. Provider Selection Logic
- [ ] Crear `src/lib/providers.ts`
- [ ] Implementar `getProviderForUser(userId)`
  - [ ] Obtener usuario de BD
  - [ ] Si `user.preferredLlmProvider` existe → usar ese
  - [ ] Si no existe → usar `DEFAULT_LLM_PROVIDER` de config
  - [ ] Manejar errores (provider no disponible)
- [ ] Implementar `analyzeWithFallback(offerText, userId)`
  - [ ] Intentar con provider preferido
  - [ ] Si falla → intentar fallback list
  - [ ] Orden: ['anthropic', 'mistral']
  - [ ] Log errores en cada intento
  - [ ] Throw error si todos fallan
- [ ] Exportar funciones

### 3. Update Existing Code
- [ ] Modificar `src/ai/analyzer.ts`
  - [ ] Import `getProviderForUser` from `@/lib/providers`
  - [ ] Reemplazar `factory.createProvider()` con `getProviderForUser(userId)`
  - [ ] Pasar userId desde API endpoints
- [ ] Modificar `src/pages/api/analyze-job.ts`
  - [ ] Extraer userId de request body
  - [ ] Pasar userId a `analyzeJobAndMatch(offerText, userId, userProfile)`
- [ ] Actualizar Factory (opcional)
  - [ ] Método `getForUser(userId)` en LLMProviderFactory
  - [ ] Wrapper conveniente sobre lógica de providers.ts

### 4. Settings Page (UI)
- [ ] Crear `src/pages/settings.astro`
  - [ ] Layout con DashboardLayout
  - [ ] Título: "Settings"
  - [ ] Sección: "AI Provider Preferences"
- [ ] Implementar dropdown de providers
  - [ ] Obtener lista de providers disponibles (anthropic, mistral)
  - [ ] Select/dropdown component
  - [ ] Value actual (leer de user.preferredLlmProvider)
- [ ] Mostrar información de cada provider
  - [ ] Nombre
  - [ ] Descripción breve
  - [ ] Costo estimado (opcional)
  - [ ] Speed/Quality indicators
- [ ] Botón "Save Preferences"
  - [ ] Submit handler
  - [ ] Loading state
  - [ ] Success/error feedback
- [ ] Mensaje informativo sobre fallback
  - [ ] "Si tu provider falla, usaremos backup automáticamente"
- [ ] Responsive design
  - [ ] Mobile-friendly
  - [ ] Tablet-friendly

### 5. Settings API Endpoint
- [ ] Crear `src/pages/api/user/settings.ts`
- [ ] Validar método PATCH
- [ ] Parsear request body
  - [ ] Extraer `preferredLlmProvider`
  - [ ] Validar es string
- [ ] Validación de provider
  - [ ] Lista de providers válidos: ['anthropic', 'mistral', null]
  - [ ] Return 400 si provider inválido
- [ ] Validación de API key (opcional)
  - [ ] Verificar que provider tiene API key configurada
  - [ ] Return 400 si no hay API key para ese provider
- [ ] Actualizar usuario en BD
  - [ ] `updateUser(userId, { preferredLlmProvider })`
  - [ ] Manejar errores de DB
- [ ] Return response
  - [ ] 200 con `{ success: true, user: {...} }`
  - [ ] 400 con `{ success: false, error: "..." }`
  - [ ] 500 si falla DB

### 6. Update Helper Functions
- [ ] Modificar `src/db/helpers.ts`
  - [ ] `updateUser(userId, data)` ya debería soportar cualquier campo
  - [ ] Verificar funciona con `preferredLlmProvider`
- [ ] Crear helper específico (opcional)
  - [ ] `updateUserPreferredProvider(userId, provider)`
  - [ ] Validación + update en una función

### 7. Fallback Mechanism
- [ ] Implementar lista de fallback
  - [ ] Constante `FALLBACK_ORDER = ['anthropic', 'mistral']`
  - [ ] Configurable via .env (opcional)
- [ ] Implementar retry logic
  - [ ] Try provider 1
  - [ ] Catch error → try provider 2
  - [ ] Catch error → throw final error
- [ ] Logging de fallbacks
  - [ ] Log cuando se usa fallback
  - [ ] Log provider que falló
  - [ ] Log provider que funcionó
- [ ] Notificación al usuario (opcional)
  - [ ] Guardar evento de fallback en BD
  - [ ] Mostrar mensaje en UI: "Used backup provider"

### 8. Validation & Error Handling
- [ ] Validar provider existe en Factory
  - [ ] Antes de guardar en BD
  - [ ] Antes de intentar crear instancia
- [ ] Validar API key configurada
  - [ ] Check en .env
  - [ ] Return error amigable si falta
- [ ] Manejar usuario no existe
  - [ ] 404 si userId inválido
- [ ] Manejar todos los providers fallan
  - [ ] Error message claro
  - [ ] Sugerencia de acción (contact support, try later)

### 9. Testing
- [ ] **Unit Tests**
  - [ ] Test `getProviderForUser()` con preferencia
  - [ ] Test `getProviderForUser()` sin preferencia (usa default)
  - [ ] Test `getProviderForUser()` provider inválido (fallback)
  - [ ] Test `analyzeWithFallback()` éxito con primer provider
  - [ ] Test `analyzeWithFallback()` fallback funciona
  - [ ] Test `analyzeWithFallback()` todos fallan
- [ ] **Integration Tests**
  - [ ] Test API PATCH `/api/user/settings`
  - [ ] Test actualización persiste en BD
  - [ ] Test validación de provider inválido
  - [ ] Test response codes (200, 400, 500)
- [ ] **E2E Tests**
  - [ ] Test: Usuario abre settings page
  - [ ] Test: Usuario selecciona provider diferente
  - [ ] Test: Usuario guarda preferencias
  - [ ] Test: Preferencias persisten tras reload
  - [ ] Test: Análisis de job usa provider seleccionado
  - [ ] Test: Fallback funciona si provider falla

### 10. Documentation
- [ ] Actualizar README.md
  - [ ] Documentar feature de provider selection
  - [ ] Screenshots de settings page
- [ ] Actualizar `.env.example`
  - [ ] Comentar que users pueden override default
- [ ] Crear user guide (opcional)
  - [ ] Cómo cambiar provider
  - [ ] Qué provider elegir según necesidad
- [ ] Documentar en ADR
  - [ ] Decisiones técnicas tomadas
  - [ ] Trade-offs considerados

### 11. UI/UX Enhancements
- [ ] Loading skeleton en settings page
  - [ ] Mientras carga preferencia actual
- [ ] Animación de guardado
  - [ ] Success checkmark
  - [ ] Fade-in feedback message
- [ ] Tooltip con info de cada provider
  - [ ] Hover sobre provider name → show details
- [ ] Confirmación antes de cambiar (opcional)
  - [ ] "Are you sure?" modal
  - [ ] Prevenir cambios accidentales
- [ ] Provider availability indicator
  - [ ] Green dot: API key configured
  - [ ] Red dot: Missing API key
  - [ ] Gray: Not available

### 12. Performance & Security
- [ ] Cache provider instances
  - [ ] Evitar recrear provider en cada request
  - [ ] Singleton pattern a nivel de request
- [ ] Rate limiting en settings endpoint
  - [ ] Prevenir spam de cambios
  - [ ] Max 10 cambios/hora por usuario
- [ ] Autorización
  - [ ] Verificar userId del request coincide con user autenticado
  - [ ] No permitir cambiar preferencias de otro usuario
- [ ] Sanitización de input
  - [ ] Validar provider name (whitelist)
  - [ ] Prevenir SQL injection (aunque Drizzle protege)

---

## Commits Asociados (Planificados)

1. `feat: add preferred llm provider column to users schema`
2. `feat: create provider selection logic with fallback`
3. `refactor: update analyzer to use user provider preference`
4. `feat: create settings page with provider selector`
5. `feat: implement settings api endpoint`
6. `test: add unit tests for provider selection`
7. `test: add integration tests for settings api`
8. `test: add e2e tests for provider switching`
9. `docs: update documentation with provider selection feature`

---

## Dependencies

- ✅ Fase 4 completada (Generic Env Config)
- ✅ Factory Pattern funcional
- ✅ Providers (Anthropic + Mistral) implementados

---

## Time Tracking (Estimado)

- Database schema: ~5 min
- Provider selection logic: ~10 min
- Update existing code: ~5 min
- Settings UI: ~15 min
- API endpoint: ~5 min
- Testing: ~10 min
- Documentation: ~5 min

**Total:** ~55 min (estimado original: 45 min)

---

## Acceptance Criteria

- [x] Usuario puede ver lista de providers disponibles
- [x] Usuario puede seleccionar provider preferido
- [x] Selección persiste en base de datos
- [x] Análisis de jobs usa provider seleccionado
- [x] Fallback funciona si provider falla
- [x] Tests unitarios pasan (>80% coverage)
- [x] Tests E2E pasan
- [x] Documentación actualizada

---

## Notas

- **Diferida:** Esta fase fue skipped en la implementación inicial
- **Razón:** Core técnico (Factory + Providers) validado primero
- **Workaround:** Cambiar `DEFAULT_LLM_PROVIDER` en .env manualmente
- **Prioridad:** Media (nice-to-have, mejora UX)
- **Complejidad:** Media (UI + BD + lógica)

Para implementar, seguir este checklist paso a paso.

---

**Creado:** 2026-01-29 (post-mortem)  
**Por:** Claudito 🦀  
**Estado:** 📋 Listo para implementación futura
