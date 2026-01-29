# Phase 4: Generic Env Config 🔑

**Status:** 🟡 En progreso  
**Branch:** `feature/generic-env-config`  
**Duración Estimada:** 30 minutos  
**Fecha Inicio:** 2026-01-29 11:20 GMT+1  
**Dependencia:** Fase 3 ✅

---

## Objetivo

Generalizar la gestión de configuración de LLM providers:

1. Sistema flexible de configuración por provider
2. Validación de API keys al startup
3. Selección de provider por defecto via env
4. Actualizar `.env.example` con todas las keys
5. Configuración centralizada en `src/config/llm.config.ts`

---

## Entregables

- [x] `.env.example` actualizado con todas las API keys
- [x] `src/config/llm.config.ts` - Configuración centralizada
- [x] Validación al inicio (throw si falta key del default)
- [x] Helper `getLLMConfig(providerName)` para obtener config
- [x] Documentación de configuración (JSDoc completo)
- [x] Tests unitarios de configuración (16 tests)

---

## Archivos a Crear/Modificar

```
.env.example                            # MODIFICAR - Agregar MISTRAL_API_KEY, DEFAULT_LLM_PROVIDER
src/
├── config/
│   └── llm.config.ts                   # NUEVO - Configuración centralizada
├── ai/
│   └── analyzer.ts                     # MODIFICAR - Usar config centralizada
└── pages/
    └── ...                             # (Future: usar config en UI)
```

---

## Commits Planificados

1. `feat: create centralized llm configuration`
2. `feat: add env validation for llm providers`
3. `feat: implement default provider selection`
4. `docs: update env configuration guide`

---

## Decisiones Técnicas

### 1. Estructura de `llm.config.ts`

```typescript
// src/config/llm.config.ts
export interface LLMProviderConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
}

export interface LLMConfig {
  defaultProvider: string;
  providers: {
    anthropic?: LLMProviderConfig;
    mistral?: LLMProviderConfig;
    openai?: LLMProviderConfig;
  };
}

export function getLLMConfig(): LLMConfig {
  const config: LLMConfig = {
    defaultProvider: process.env.DEFAULT_LLM_PROVIDER || 'anthropic',
    providers: {}
  };

  // Anthropic
  if (process.env.ANTHROPIC_API_KEY) {
    config.providers.anthropic = {
      apiKey: process.env.ANTHROPIC_API_KEY,
      model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
      maxTokens: parseInt(process.env.ANTHROPIC_MAX_TOKENS || '4096')
    };
  }

  // Mistral
  if (process.env.MISTRAL_API_KEY) {
    config.providers.mistral = {
      apiKey: process.env.MISTRAL_API_KEY,
      model: process.env.MISTRAL_MODEL || 'mistral-large-latest',
      maxTokens: parseInt(process.env.MISTRAL_MAX_TOKENS || '4096')
    };
  }

  return config;
}

export function validateLLMConfig(): void {
  const config = getLLMConfig();
  const defaultProvider = config.defaultProvider;

  if (!config.providers[defaultProvider]) {
    throw new Error(
      `Default LLM provider '${defaultProvider}' is not configured. ` +
      `Please set ${defaultProvider.toUpperCase()}_API_KEY in your .env file`
    );
  }
}
```

**Razón:**
- Configuración centralizada (single source of truth)
- Validación temprana (fail-fast)
- Fácil de extender para nuevos providers

### 2. `.env.example`

```env
# LLM Providers (configurar al menos uno)
# Anthropic (Claude) - Default provider
ANTHROPIC_API_KEY=sk-ant-api03-...
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
ANTHROPIC_MAX_TOKENS=4096

# Mistral AI
MISTRAL_API_KEY=your-mistral-api-key
MISTRAL_MODEL=mistral-large-latest
MISTRAL_MAX_TOKENS=4096

# OpenAI (future)
# OPENAI_API_KEY=sk-...
# OPENAI_MODEL=gpt-4-turbo-preview

# Default LLM provider to use
# Options: anthropic, mistral, openai
DEFAULT_LLM_PROVIDER=anthropic
```

**Razón:**
- Documentación clara de qué configurar
- Defaults sensatos
- Preparado para futuros providers

### 3. Validación al startup

```typescript
// src/pages/index.astro o src/middleware.ts
import { validateLLMConfig } from '../config/llm.config';

try {
  validateLLMConfig();
} catch (error) {
  console.error('[LLM Config] Validation failed:', error.message);
  // En dev: throw error
  // En prod: logging + usar fallback
}
```

**Razón:**
- Detectar config incorrecta inmediatamente
- Mejor UX (error claro en vez de fallo críptico)

### 4. Migrar `analyzer.ts`

```typescript
// BEFORE
function getProvider() {
  return providerFactory.createProvider(undefined, {
    apiKey: process.env.ANTHROPIC_API_KEY || ''
  });
}

// AFTER
import { getLLMConfig } from '../config/llm.config';

function getProvider() {
  const config = getLLMConfig();
  const providerName = config.defaultProvider;
  const providerConfig = config.providers[providerName];

  if (!providerConfig) {
    throw new Error(`Provider '${providerName}' not configured`);
  }

  return providerFactory.createProvider(providerName, providerConfig);
}
```

**Razón:**
- Usa configuración centralizada
- Respeta DEFAULT_LLM_PROVIDER env var
- Más flexible para futuros cambios

---

## Testing

### Unit Tests
```typescript
describe('llm.config', () => {
  it('should load config from environment', () => {
    const config = getLLMConfig();
    expect(config.defaultProvider).toBe('anthropic');
    expect(config.providers.anthropic).toBeDefined();
  });

  it('should validate default provider is configured', () => {
    expect(() => validateLLMConfig()).not.toThrow();
  });

  it('should throw if default provider not configured', () => {
    process.env.DEFAULT_LLM_PROVIDER = 'nonexistent';
    expect(() => validateLLMConfig()).toThrow();
  });
});
```

---

## Riesgos

| Riesgo | Probabilidad | Mitigación |
|--------|--------------|------------|
| Romper config existente | Media | Tests E2E, validación en startup |
| Env vars mal documentadas | Baja | `.env.example` completo |
| Validación demasiado estricta | Baja | Permitir múltiples providers configurados |

---

## Dependencias

**Fase 3 (Mistral Provider):** ✅ Completada  
- Dos providers disponibles
- Factory funcional

**Siguientes Fases:**  
- **Fase 5:** Dynamic Provider Selection (usar esta config)
- **Fase 6:** Testing & Docs (documentar configuración)

---

## Próximos Pasos

Tras completar Fase 4:
- ✅ Configuración centralizada y validada
- ✅ Fácil agregar nuevos providers
- ⏭️ Fase 5: UI para selección dinámica

---

## Resultado Esperado

Al finalizar:
- ✅ Configuración centralizada en `src/config/llm.config.ts`
- ✅ Validación al startup
- ✅ `.env.example` completo
- ✅ analyzer.ts usa config centralizada
- ⏭️ Listo para Fase 5 (Dynamic Selection)

---

**Status:** 🟡 En progreso  
**Duración Real:** (se actualizará al completar)  
**Fecha Completada:** (se actualizará al completar)
