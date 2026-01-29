# LLM Factory Pattern - Project Overview

## 🎯 ¿Qué es este proyecto?

Refactorización del sistema de integración con LLMs (Large Language Models) para:

1. **Aplicar patrones de diseño** (Factory + Strategy)
2. **Soportar múltiples providers** (Anthropic, Mistral, OpenAI, etc.)
3. **Generalizar configuración** de API keys
4. **Permitir cambio dinámico** de provider sin modificar código

---

## 📁 Archivos del Plan

```
.planning/
├── LLMS_README.md          # ← Estás aquí (overview)
├── LLMS_MASTER_PLAN.md     # Plan completo con 6 fases
├── LLMS_PROGRESS.md        # Tracking de progreso
├── phase-1.md              # (Se creará al empezar Fase 1)
├── phase-1-tasks.md        # (Se creará al empezar Fase 1)
└── ...                     # Y así para cada fase
```

---

## 🏗️ Arquitectura Propuesta

### Antes (Actual)
```typescript
// ❌ Hardcoded, no extensible
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
```

### Después (Objetivo)
```typescript
// ✅ Factory Pattern, extensible
const factory = LLMProviderFactory.getInstance();
const provider = factory.createProvider('mistral'); // o 'anthropic', 'openai'...

const analysis = await provider.analyzeJobOffer(offerText);
```

---

## 🚀 Fases del Proyecto

| # | Fase | Duración | Descripción |
|---|------|----------|-------------|
| 1 | **Arquitectura** | 30 min | Definir interfaces y Factory |
| 2 | **Refactor Anthropic** | 45 min | Convertir código actual en Provider |
| 3 | **Mistral Provider** | 1h | Implementar Mistral como nuevo provider |
| 4 | **Generic Env Config** | 30 min | Generalizar manejo de API keys |
| 5 | **Dynamic Selection** | 45 min | UI para elegir provider + fallback |
| 6 | **Testing & Docs** | 1h | Tests + documentación completa |

**Total estimado:** 4-5 horas

---

## 🎨 Patrones de Diseño Aplicados

### 1. **Factory Pattern**
Crea instancias de providers según configuración:
```typescript
class LLMProviderFactory {
  createProvider(name: string): LLMProvider {
    switch(name) {
      case 'anthropic': return new AnthropicProvider();
      case 'mistral': return new MistralProvider();
      // ...
    }
  }
}
```

### 2. **Strategy Pattern**
Todos los providers implementan la misma interfaz:
```typescript
interface LLMProvider {
  analyzeJobOffer(text: string): Promise<JobAnalysisResult>;
  calculateMatchScore(analysis, user): Promise<number>;
}
```

### 3. **Singleton Pattern**
Factory única en toda la aplicación:
```typescript
const factory = LLMProviderFactory.getInstance();
```

---

## 🔑 Configuración de API Keys (Fase 4)

### `.env.example` (Después)
```env
# LLM Providers - Configurar al menos uno
ANTHROPIC_API_KEY=sk-ant-...
MISTRAL_API_KEY=...
OPENAI_API_KEY=sk-...

# Default provider (usado si no se especifica otro)
DEFAULT_LLM_PROVIDER=anthropic
```

### Validación al Startup
```typescript
// src/config/llm.config.ts
if (!process.env.ANTHROPIC_API_KEY && DEFAULT_LLM_PROVIDER === 'anthropic') {
  throw new Error('ANTHROPIC_API_KEY is required');
}
```

---

## 📊 Providers Planeados

### Fase 3 (MVP)
- ✅ **Anthropic (Claude)** - Ya implementado, se refactoriza
- 🆕 **Mistral AI** - Se implementará en Fase 3

### Futuro (Roadmap)
- 🔮 **OpenAI** (GPT-4, GPT-4 Turbo)
- 🔮 **Google Gemini**
- 🔮 **Cohere**
- 🔮 **Llama local** (via Ollama)

---

## 🧪 Testing Strategy

### Unit Tests
```typescript
describe('AnthropicProvider', () => {
  it('should implement LLMProvider interface', () => {
    const provider = new AnthropicProvider(mockConfig);
    expect(provider.analyzeJobOffer).toBeDefined();
  });
});
```

### Integration Tests
```typescript
it('should analyze job offer with real API', async () => {
  const provider = factory.createProvider('mistral');
  const result = await provider.analyzeJobOffer(sampleOffer);
  expect(result.requirements).toBeDefined();
});
```

### E2E Tests
```typescript
it('should switch provider dynamically', async () => {
  await updateUserSettings({ llmProvider: 'mistral' });
  const job = await analyzeJob(offerText, userId);
  expect(job.llm_provider_used).toBe('mistral');
});
```

---

## 📈 Beneficios Esperados

### Técnicos
- ✅ **Código desacoplado** - Cambios en un provider no afectan otros
- ✅ **Fácil testing** - Mocks sencillos con interfaces
- ✅ **Extensibilidad** - Agregar provider nuevo <30 min

### Negocio
- 💰 **Optimización de costos** - Elegir el más barato por tarea
- 🛡️ **Resiliencia** - Fallback automático si un provider falla
- 🚀 **Flexibilidad** - A/B testing de providers

---

## 🚦 Cómo Empezar

### Opción 1: Ejecutar Fase por Fase (Manual)
```bash
# 1. Revisar el plan completo
cat .planning/LLMS_MASTER_PLAN.md

# 2. Crear archivos de planificación de Fase 1
# (Seguir workflow definido en AGENTS.md)

# 3. Ejecutar Fase 1
# 4. Revisar resultados
# 5. Continuar con Fase 2...
```

### Opción 2: Lanzar Subagente (Automatizado)
```bash
# Lanzar subagente que ejecute todas las fases
# (Asegurarse de que siga el workflow: crear plan + tasks antes de ejecutar)
```

---

## 📚 Documentación a Generar

Al finalizar tendremos:

1. **`docs/LLM_PROVIDERS.md`** - Guía técnica de la arquitectura
2. **`docs/ADD_NEW_PROVIDER.md`** - Tutorial paso a paso para agregar providers
3. **`docs/ADR-001-llm-factory-pattern.md`** - Architecture Decision Record
4. **Tests coverage report** - >80% coverage esperado

---

## 🎯 Criterios de Éxito

- [x] Plan maestro creado
- [ ] Al menos 2 providers funcionales (Anthropic + Mistral)
- [ ] Código 100% desacoplado
- [ ] Tests >80% coverage
- [ ] Zero breaking changes
- [ ] Documentación completa
- [ ] Tiempo de agregar nuevo provider <30 min

---

## 🐛 Riesgos Conocidos

1. **Prompts diferentes por provider** → Crear templates adaptativos
2. **Formato de respuesta varía** → Parser robusto con validación
3. **Costos de experimentación** → Rate limiting + logging

---

## 📞 Contacto

**Creado por:** Claudito 🦀  
**Fecha:** 2026-01-29  
**Versión:** 1.0

---

**¿Listo para empezar?** → Lee `LLMS_MASTER_PLAN.md` para ver el plan completo 🚀
