# Master Plan - LLM API Design Patterns

## Objetivo
Refactorizar el sistema de integración con LLMs aplicando **Factory Pattern** para soportar múltiples providers de IA (Anthropic, Mistral, OpenAI, etc.) de forma extensible y mantenible.

---

## Problema Actual

**Código acoplado a Anthropic:**
```typescript
// src/ai/client.ts - Hardcoded
import Anthropic from '@anthropic-ai/sdk';
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});
```

**Limitaciones:**
- ❌ Imposible cambiar de provider sin modificar código
- ❌ No se pueden usar múltiples providers simultáneamente
- ❌ Agregar un nuevo LLM requiere refactorizar toda la lógica
- ❌ Testing complicado (no hay interfaces)
- ❌ API keys hardcoded por provider

---

## Solución: Factory Pattern + Strategy Pattern

### Arquitectura Propuesta

```
┌─────────────────────────────────────┐
│   LLMProviderFactory (Singleton)    │
│  - createProvider(name, config)     │
│  - registerProvider(name, class)    │
└──────────────┬──────────────────────┘
               │
               ├──> AnthropicProvider (implements LLMProvider)
               ├──> MistralProvider   (implements LLMProvider)
               ├──> OpenAIProvider    (implements LLMProvider)
               └──> CustomProvider    (implements LLMProvider)
```

### Interface Común

```typescript
interface LLMProvider {
  // Análisis de ofertas
  analyzeJobOffer(offerText: string): Promise<JobAnalysisResult>;
  
  // Cálculo de match score
  calculateMatchScore(
    analysis: JobAnalysisResult,
    userProfile: User
  ): Promise<number>;
  
  // Generación de texto (opcional)
  generateText?(prompt: string): Promise<string>;
  
  // Metadata del provider
  name: string;
  model: string;
  maxTokens: number;
}
```

---

## FASES DEL PROYECTO

---

## FASE 1: Diseño de Arquitectura 🏗️

**Duración Estimada:** 30 min  
**Branch:** `feature/llm-factory-architecture`

### Objetivos
- Definir interfaces TypeScript
- Diseñar Factory Pattern
- Planificar estructura de carpetas
- Documentar decisiones de diseño

### Entregables
- [ ] `src/ai/interfaces/LLMProvider.ts` - Interface base
- [ ] `src/ai/interfaces/ProviderConfig.ts` - Configuración
- [ ] `src/ai/factory/LLMProviderFactory.ts` - Factory class
- [ ] Diagrama de clases (en documentación)
- [ ] ADR (Architecture Decision Record)

### Commits Planificados
1. `docs: add architecture decision record for llm factory pattern`
2. `feat: define llm provider interface`
3. `feat: create provider factory skeleton`

---

## FASE 2: Refactorizar Anthropic como Provider 🔄

**Duración Estimada:** 45 min  
**Branch:** `feature/anthropic-provider-adapter`  
**Dependencia:** Fase 1

### Objetivos
- Convertir código actual en un Provider
- Implementar interface LLMProvider
- Mantener funcionalidad existente
- Tests unitarios

### Entregables
- [ ] `src/ai/providers/AnthropicProvider.ts`
- [ ] Implementación completa de LLMProvider
- [ ] Migración de `analyzer.ts` a usar factory
- [ ] Tests con mocks
- [ ] No romper funcionalidad existente

### Commits Planificados
1. `refactor: extract anthropic client into provider class`
2. `feat: implement anthropic provider adapter`
3. `test: add unit tests for anthropic provider`
4. `refactor: migrate analyzer to use provider factory`

---

## FASE 3: Implementar Mistral Provider 🆕

**Duración Estimada:** 1 hora  
**Branch:** `feature/mistral-provider`  
**Dependencia:** Fase 2

### Objetivos
- Instalar Mistral SDK
- Crear MistralProvider siguiendo el patrón
- Registrar en Factory
- Probar equivalencia con Anthropic

### Entregables
- [ ] Instalar `@mistralai/mistralai` SDK
- [ ] `src/ai/providers/MistralProvider.ts`
- [ ] Implementación de interface LLMProvider
- [ ] Adaptar prompts para Mistral (si necesario)
- [ ] Tests de integración
- [ ] Documentación de uso

### Commits Planificados
1. `deps: add mistral ai sdk`
2. `feat: implement mistral provider adapter`
3. `feat: register mistral in provider factory`
4. `test: add mistral provider integration tests`
5. `docs: document mistral provider usage`

---

## FASE 4: Generalizar Gestión de API Keys 🔑

**Duración Estimada:** 30 min  
**Branch:** `feature/generic-env-config`  
**Dependencia:** Fase 3

### Objetivos
- Sistema flexible de configuración
- Soporte para múltiples API keys
- Validación de configuración al startup
- Selección de provider por defecto

### Entregables
- [ ] Actualizar `.env.example` con todas las keys
  ```env
  # LLM Providers (configurar al menos uno)
  ANTHROPIC_API_KEY=sk-ant-...
  MISTRAL_API_KEY=...
  OPENAI_API_KEY=sk-...
  
  # Default LLM provider
  DEFAULT_LLM_PROVIDER=anthropic
  ```
- [ ] `src/config/llm.config.ts` - Configuración centralizada
- [ ] Validación al inicio (throw si falta key del default)
- [ ] Helper para obtener config por provider
- [ ] Documentación de configuración

### Commits Planificados
1. `feat: create centralized llm configuration`
2. `feat: add env validation for llm providers`
3. `feat: implement default provider selection`
4. `docs: update env configuration guide`

---

## FASE 5: Selector Dinámico de Provider 🎛️

**Duración Estimada:** 45 min  
**Branch:** `feature/dynamic-provider-selection`  
**Dependencia:** Fase 4

### Objetivos
- Permitir seleccionar provider en runtime
- UI en dashboard para cambiar provider
- Persistir preferencia del usuario
- Fallback automático si un provider falla

### Entregables
- [ ] Campo `preferred_llm_provider` en tabla `users`
- [ ] Migration para agregar columna
- [ ] UI: Dropdown en settings del dashboard
- [ ] API: `PATCH /api/user/settings` para actualizar
- [ ] Lógica de fallback (Anthropic → Mistral → error)
- [ ] Tests end-to-end

### Commits Planificados
1. `feat: add preferred llm provider to user schema`
2. `feat: create settings page for llm provider selection`
3. `feat: implement provider fallback mechanism`
4. `test: add e2e tests for provider switching`

---

## FASE 6: Testing & Documentación ✅

**Duración Estimada:** 1 hora  
**Branch:** `develop`  
**Dependencia:** Fase 5

### Objetivos
- Suite completa de tests
- Documentación técnica
- Guía para agregar nuevos providers
- Performance benchmarks

### Entregables
- [ ] Tests unitarios (>80% coverage)
- [ ] Tests de integración por provider
- [ ] Tests end-to-end del flujo completo
- [ ] `docs/LLM_PROVIDERS.md` - Guía técnica
- [ ] `docs/ADD_NEW_PROVIDER.md` - Tutorial paso a paso
- [ ] Benchmarks de costo y latencia por provider
- [ ] CHANGELOG actualizado

### Commits Planificados
1. `test: add comprehensive unit tests for all providers`
2. `test: add integration tests for provider factory`
3. `docs: create llm providers technical guide`
4. `docs: add tutorial for adding new providers`
5. `perf: benchmark provider performance and costs`

---

## Cronograma Estimado

| Fase | Duración | Inicio | Fin | Status |
|------|----------|--------|-----|--------|
| 1. Arquitectura | 30 min | Day 1 | Day 1 | 🟡 Pending |
| 2. Refactor Anthropic | 45 min | Day 1 | Day 1 | 🟡 Pending |
| 3. Mistral Provider | 1h | Day 1 | Day 1 | 🟡 Pending |
| 4. Generic Env Config | 30 min | Day 1 | Day 1 | 🟡 Pending |
| 5. Dynamic Selection | 45 min | Day 1-2 | Day 2 | 🟡 Pending |
| 6. Testing & Docs | 1h | Day 2 | Day 2 | 🟡 Pending |

**Total Estimado:** 4-5 horas de desarrollo

---

## Beneficios

### ✅ Extensibilidad
```typescript
// Agregar un nuevo provider es trivial:
class OpenAIProvider implements LLMProvider {
  // Implementar interface
}
factory.registerProvider('openai', OpenAIProvider);
```

### ✅ Mantenibilidad
- Cambios aislados por provider
- Testing independiente
- Fácil de debuggear

### ✅ Flexibilidad
- Cambiar provider sin tocar código
- Múltiples providers en paralelo (future: load balancing)
- A/B testing de providers

### ✅ Costos Optimizados
- Elegir el más barato por tarea
- Fallback si un provider tiene downtime
- Comparar calidad vs costo

---

## Ejemplo de Uso Final

```typescript
// Config
const factory = LLMProviderFactory.getInstance();

// Opción 1: Usar default
const provider = factory.createProvider();

// Opción 2: Especificar provider
const mistral = factory.createProvider('mistral');

// Opción 3: Desde user preference
const userProvider = factory.createProvider(user.preferred_llm_provider);

// Uso transparente
const analysis = await provider.analyzeJobOffer(offerText);
const score = await provider.calculateMatchScore(analysis, user);
```

---

## Providers Futuros (Roadmap)

- [ ] **OpenAI** (GPT-4, GPT-4 Turbo)
- [ ] **Google Gemini**
- [ ] **Cohere**
- [ ] **Llama** (local via Ollama)
- [ ] **Custom Fine-tuned** models

---

## Riesgos & Mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Incompatibilidad de prompts entre providers | Alta | Medio | Crear prompt templates adaptativos |
| Diferencias en formato de respuesta | Media | Alto | Parser robusto con validación |
| Romper funcionalidad existente | Baja | Alto | Tests exhaustivos + feature flags |
| Aumento de costos por experimentación | Media | Medio | Rate limiting + logs de uso |

---

## Métricas de Éxito

- ✅ Código 100% desacoplado de provider específico
- ✅ Al menos 2 providers funcionales (Anthropic + Mistral)
- ✅ Tests coverage >80%
- ✅ Documentación completa para agregar providers
- ✅ Zero breaking changes en funcionalidad existente
- ✅ Tiempo de agregar nuevo provider <30 min

---

**Plan Creado:** 2026-01-29  
**Versión:** 1.0  
**Autor:** Claudito 🦀
