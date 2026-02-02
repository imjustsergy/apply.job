# Phase 5: Dynamic Provider Selection 🎛️

**Status:** ⏭️ Skipped (Fase diferida)  
**Branch:** `feature/dynamic-provider-selection`  
**Duración Estimada:** 45 minutos  
**Dependencias:** Fase 4 completada

---

## Objetivo

Permitir al usuario seleccionar dinámicamente qué provider de LLM utilizar sin modificar código, con persistencia de preferencias y sistema de fallback automático.

---

## Entregables

### ✅ Schema Changes
- [ ] Agregar columna `preferred_llm_provider` a tabla `users`
- [ ] Migration para agregar columna (nullable, default: null)
- [ ] Actualizar schema de Drizzle

### ✅ UI - Settings Page
- [ ] Crear página `/settings` (o `/dashboard/settings`)
- [ ] Dropdown para seleccionar provider (Anthropic, Mistral, [futuro: OpenAI])
- [ ] Mostrar provider actual seleccionado
- [ ] Botón "Save Preferences"
- [ ] Feedback visual al guardar
- [ ] Información sobre cada provider (costo, velocidad, calidad)

### ✅ API Endpoint
- [ ] `PATCH /api/user/settings` 
- [ ] Validar provider seleccionado existe
- [ ] Actualizar campo `preferred_llm_provider` en DB
- [ ] Return 200 con confirmación
- [ ] Manejo de errores (provider inválido, usuario no existe)

### ✅ Provider Selection Logic
- [ ] Función `getProviderForUser(userId)` 
  - Lee `preferred_llm_provider` de DB
  - Si no está configurado → usa `DEFAULT_LLM_PROVIDER` de config
  - Si provider no tiene API key → fallback a default
- [ ] Actualizar `analyzer.ts` para usar `getProviderForUser()`

### ✅ Fallback Mechanism
- [ ] Lista de fallback ordenada: `['anthropic', 'mistral']`
- [ ] Si provider preferido falla (API error, timeout):
  - Log error
  - Intentar siguiente provider en lista
  - Si todos fallan → return error al usuario
- [ ] Notificar al usuario si usó fallback (opcional)

### ✅ Testing
- [ ] Test: Cambiar provider desde UI funciona
- [ ] Test: Provider selection persiste en DB
- [ ] Test: Fallback funciona si provider falla
- [ ] Test: Error si todos los providers fallan
- [ ] Test: Usuario sin preferencia usa default

---

## Commits Planificados

1. `feat: add preferred llm provider to user schema`
2. `feat: create settings page for llm provider selection`
3. `feat: implement api endpoint for updating user preferences`
4. `feat: implement provider selection logic with user preferences`
5. `feat: implement provider fallback mechanism`
6. `test: add e2e tests for provider switching`

---

## Archivos a Crear/Modificar

### Nuevos Archivos
```
src/
├── pages/
│   ├── settings.astro                    # UI de settings
│   └── api/
│       └── user/
│           └── settings.ts               # PATCH endpoint
└── db/
    └── migrations/
        └── 000X_add_preferred_llm_provider.sql  # Migration
```

### Archivos a Modificar
```
src/
├── db/
│   └── schema.ts                         # Agregar columna
├── ai/
│   ├── analyzer.ts                       # Usar getProviderForUser()
│   └── factory/
│       └── LLMProviderFactory.ts         # Método getForUser()
└── lib/
    └── providers.ts                      # Lógica de fallback (nuevo)
```

---

## Decisiones Técnicas

### 1. **Persistencia en BD vs LocalStorage**
**Decisión:** Base de datos (columna `preferred_llm_provider`)  
**Razón:** 
- Sincronización entre dispositivos
- Persistente incluso si usuario borra cookies
- Permite analytics de preferencias

### 2. **Fallback Automático vs Manual**
**Decisión:** Automático con logging  
**Razón:**
- Mejor UX (usuario no ve errores técnicos)
- Resiliencia del sistema
- Se puede notificar opcionalmente después

### 3. **Default Provider**
**Decisión:** Anthropic Claude (configurado en .env)  
**Razón:**
- Ya implementado en MVP
- Calidad probada para análisis de ofertas
- Balance costo/performance

### 4. **UI Location**
**Decisión:** Página `/settings` standalone  
**Razón:**
- Evita sobrecargar dashboard principal
- Fácil de expandir con más settings
- Separación de responsabilidades

### 5. **Validación de API Keys**
**Decisión:** Validar al guardar preferencia (opcional health check)  
**Razón:**
- Evitar configurar provider sin API key
- Feedback inmediato al usuario
- Prevenir errores en runtime

---

## Schema Changes

### Migration SQL

```sql
-- 000X_add_preferred_llm_provider.sql
ALTER TABLE users 
ADD COLUMN preferred_llm_provider TEXT DEFAULT NULL;

-- Valores válidos: 'anthropic', 'mistral', 'openai', etc.
-- NULL = usa default del sistema
```

### Drizzle Schema Update

```typescript
// src/db/schema.ts
export const users = sqliteTable('users', {
  // ... campos existentes
  preferredLlmProvider: text('preferred_llm_provider'), // nullable
});
```

---

## UI Mockup (Settings Page)

```
┌────────────────────────────────────────────┐
│  Settings                                  │
├────────────────────────────────────────────┤
│                                            │
│  AI Provider Preferences                   │
│                                            │
│  Select your preferred AI provider:        │
│                                            │
│  ┌──────────────────────────────────────┐ │
│  │ Anthropic Claude (Recommended)    ▼│  │
│  └──────────────────────────────────────┘ │
│                                            │
│  ℹ️  Provider details:                     │
│  • Speed: Fast                             │
│  • Cost: $0.009/analysis                   │
│  • Quality: Excellent                      │
│                                            │
│  ┌──────────────┐                         │
│  │ Save Changes │                         │
│  └──────────────┘                         │
│                                            │
│  ⚠️  If your selected provider fails,      │
│     we'll automatically use a backup.      │
│                                            │
└────────────────────────────────────────────┘
```

---

## API Endpoint Design

### Request
```http
PATCH /api/user/settings
Content-Type: application/json

{
  "preferredLlmProvider": "mistral"
}
```

### Response (Success)
```json
{
  "success": true,
  "message": "Preferences updated successfully",
  "user": {
    "id": 1,
    "preferredLlmProvider": "mistral"
  }
}
```

### Response (Error - Provider Inválido)
```json
{
  "success": false,
  "error": "Invalid provider. Available: anthropic, mistral"
}
```

### Response (Error - API Key Missing)
```json
{
  "success": false,
  "error": "Provider 'openai' requires API key configuration"
}
```

---

## Provider Selection Logic

```typescript
// src/lib/providers.ts

import { getUserById } from '@/db/helpers';
import config from '@/config/llm.config';
import { LLMProviderFactory } from '@/ai/factory/LLMProviderFactory';

export async function getProviderForUser(userId: number): Promise<LLMProvider> {
  const factory = LLMProviderFactory.getInstance();
  
  // 1. Intentar con preferencia del usuario
  const user = await getUserById(userId);
  if (user?.preferredLlmProvider) {
    try {
      return factory.createProvider(user.preferredLlmProvider);
    } catch (error) {
      console.warn(`Failed to create preferred provider ${user.preferredLlmProvider}`, error);
      // Continuar con fallback
    }
  }
  
  // 2. Usar default del sistema
  try {
    return factory.createProvider(config.defaultProvider);
  } catch (error) {
    console.warn(`Failed to create default provider ${config.defaultProvider}`, error);
  }
  
  // 3. Fallback final (Anthropic hardcoded)
  return factory.createProvider('anthropic');
}
```

---

## Fallback Mechanism

```typescript
// src/lib/providers.ts

const FALLBACK_ORDER = ['anthropic', 'mistral', 'openai'];

export async function analyzeWithFallback(
  offerText: string,
  userId: number
): Promise<JobAnalysisResult> {
  const provider = await getProviderForUser(userId);
  
  // Intentar con provider preferido
  try {
    return await provider.analyzeJobOffer(offerText);
  } catch (error) {
    console.error(`Provider ${provider.name} failed:`, error);
    
    // Intentar con fallbacks
    for (const fallbackName of FALLBACK_ORDER) {
      if (fallbackName === provider.name) continue; // Skip ya intentado
      
      try {
        const factory = LLMProviderFactory.getInstance();
        const fallbackProvider = factory.createProvider(fallbackName);
        console.log(`Trying fallback provider: ${fallbackName}`);
        
        const result = await fallbackProvider.analyzeJobOffer(offerText);
        
        // TODO: Opcional - notificar al usuario que se usó fallback
        
        return result;
      } catch (fallbackError) {
        console.error(`Fallback ${fallbackName} also failed:`, fallbackError);
        continue;
      }
    }
    
    // Todos los providers fallaron
    throw new Error('All LLM providers failed. Please try again later.');
  }
}
```

---

## Testing Strategy

### Unit Tests
```typescript
describe('Provider Selection', () => {
  it('should use user preferred provider', async () => {
    const user = { id: 1, preferredLlmProvider: 'mistral' };
    const provider = await getProviderForUser(user.id);
    expect(provider.name).toBe('mistral');
  });
  
  it('should fallback to default if preferred unavailable', async () => {
    // Mock Mistral API key missing
    const provider = await getProviderForUser(1);
    expect(provider.name).toBe('anthropic'); // default
  });
});
```

### Integration Tests
```typescript
describe('Settings API', () => {
  it('should update user provider preference', async () => {
    const response = await fetch('/api/user/settings', {
      method: 'PATCH',
      body: JSON.stringify({ preferredLlmProvider: 'mistral' })
    });
    
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.user.preferredLlmProvider).toBe('mistral');
  });
});
```

### E2E Tests
```typescript
test('user can change provider from UI', async ({ page }) => {
  await page.goto('/settings');
  await page.selectOption('[name="provider"]', 'mistral');
  await page.click('button:has-text("Save Changes")');
  
  await expect(page.locator('.success-message')).toBeVisible();
  
  // Verificar persistió en DB
  const user = await getUserById(1);
  expect(user.preferredLlmProvider).toBe('mistral');
});
```

---

## Mejoras Futuras

- [ ] **Health Check de Providers:** Ping periódico para verificar disponibilidad
- [ ] **Analytics:** Tracking de qué provider usa cada usuario
- [ ] **Cost Tracking:** Mostrar gasto por provider al usuario
- [ ] **Provider Recommendations:** Sugerir mejor provider según uso
- [ ] **A/B Testing:** Rotar providers para comparar calidad

---

## Razón de Skip (Fase Diferida)

Esta fase requiere:
1. Desarrollo de UI (settings page)
2. Migration de base de datos
3. Tests E2E con UI

**Decisión:** Diferir hasta que el core técnico (Factory Pattern + Providers) esté validado en producción.

**Workaround temporal:** Admin puede cambiar `DEFAULT_LLM_PROVIDER` en `.env` para cambiar provider globalmente.

**Prioridad:** Media (nice-to-have, no blocker para MVP)

---

## Próximos Pasos para Implementar

Si decides implementar esta fase:

1. Leer este documento completo
2. Crear `phase-5-tasks.md` con checklist detallado
3. Ejecutar migration de BD
4. Implementar UI en Astro + React
5. Implementar API endpoint
6. Actualizar `analyzer.ts` para usar lógica de selección
7. Escribir tests
8. Deploy y monitorear

---

**Estimado:** 45 minutos de desarrollo  
**Complejidad:** Media (UI + DB + lógica)  
**Valor:** Alto (UX mejorada considerablemente)

---

**Creado:** 2026-01-29 (post-mortem)  
**Por:** Claudito 🦀  
**Estado:** 📋 Documentación completa, implementación pendiente
