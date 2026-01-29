# Phase 1: Diseño de Arquitectura 🏗️

**Status:** ✅ Completada  
**Branch:** `feature/llm-factory-architecture`  
**Duración Estimada:** 30 minutos  
**Duración Real:** 22 minutos  
**Fecha Inicio:** 2026-01-29 09:40 GMT+1  
**Fecha Completada:** 2026-01-29 10:02 GMT+1

---

## Objetivo

Definir la arquitectura base del sistema de LLM Factory Pattern:
- Interfaces TypeScript para abstraer providers
- Factory Pattern para creación de instancias
- Estructura de carpetas escalable
- Documentar decisiones de diseño

**Sin escribir lógica de negocio**, solo las interfaces y esqueletos.

---

## Entregables

- [x] `src/ai/interfaces/LLMProvider.ts` - Interface principal
- [x] `src/ai/interfaces/ProviderConfig.ts` - Tipos de configuración
- [x] `src/ai/interfaces/index.ts` - Barrel export
- [x] `src/ai/factory/LLMProviderFactory.ts` - Factory skeleton
- [x] `docs/ADR-001-llm-factory-pattern.md` - Architecture Decision Record
- [x] Actualizar `phase-1-tasks.md` con progreso

---

## Archivos a Crear

```
src/ai/
├── interfaces/
│   ├── LLMProvider.ts        # Interface base con métodos comunes
│   ├── ProviderConfig.ts     # Tipos para configuración
│   └── index.ts              # Exports
├── factory/
│   └── LLMProviderFactory.ts # Singleton Factory
└── providers/                # (Fase 2+)
    └── (vacio por ahora)

docs/
└── ADR-001-llm-factory-pattern.md
```

---

## Commits Planificados

1. `docs: add architecture decision record for llm factory pattern` ✅
2. `feat: define llm provider interfaces and types` ✅
3. `feat: create provider factory skeleton` ✅

## Commits Realizados

1. `f90aebd` - docs: add architecture decision record for llm factory pattern
2. `48667ab` - feat: define llm provider interfaces and types
3. `ce757ed` - feat: create provider factory skeleton

---

## Decisiones Técnicas

### 1. Interface LLMProvider
```typescript
interface LLMProvider {
  // Métodos principales
  analyzeJobOffer(offerText: string): Promise<JobAnalysisResult>;
  calculateMatchScore(analysis: JobAnalysisResult, user: User): Promise<number>;
  
  // Metadata
  readonly name: string;
  readonly model: string;
  readonly maxTokens: number;
  
  // Opcional para providers avanzados
  generateText?(prompt: string): Promise<string>;
}
```

**Razón:** Abstraer completamente el provider, cualquier LLM que implemente esto funcionará.

### 2. Factory Singleton
```typescript
class LLMProviderFactory {
  private static instance: LLMProviderFactory;
  private providers: Map<string, typeof LLMProvider>;
  
  static getInstance(): LLMProviderFactory { ... }
  registerProvider(name: string, providerClass: typeof LLMProvider): void { ... }
  createProvider(name?: string, config?: ProviderConfig): LLMProvider { ... }
}
```

**Razón:** Singleton asegura una única instancia global, Map permite registro dinámico.

### 3. ProviderConfig
```typescript
interface ProviderConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
  // Extensible por provider
  [key: string]: any;
}
```

**Razón:** Configuración flexible, cada provider puede tener opciones custom.

### 4. Estructura de Carpetas
- `interfaces/` → Contratos (interfaces y tipos)
- `factory/` → Lógica de creación
- `providers/` → Implementaciones concretas (Fase 2+)

**Razón:** Separación clara de responsabilidades, fácil de navegar.

---

## Testing

### Unit Tests (en esta fase)
```typescript
describe('LLMProviderFactory', () => {
  it('should be a singleton', () => {
    const factory1 = LLMProviderFactory.getInstance();
    const factory2 = LLMProviderFactory.getInstance();
    expect(factory1).toBe(factory2);
  });
  
  it('should register providers', () => {
    const factory = LLMProviderFactory.getInstance();
    factory.registerProvider('test', MockProvider);
    expect(() => factory.createProvider('test')).not.toThrow();
  });
});
```

**Nota:** Tests completos en Fase 6, por ahora solo esqueletos.

---

## Dependencias

**Ninguna** - Esta fase es independiente, solo diseño de interfaces.

---

## Próximos Pasos

- **Fase 2:** Implementar AnthropicProvider usando estas interfaces
- **Fase 3:** Implementar MistralProvider siguiendo el patrón
- **Fase 5:** Usar factory en la lógica de negocio

---

## Riesgos

| Riesgo | Probabilidad | Mitigación |
|--------|--------------|------------|
| Interface incompleta para providers | Media | Revisar métodos de @anthropic-ai/sdk antes de definir |
| Factory pattern demasiado complejo | Baja | Mantener KISS, solo creación básica |
| Naming conflicts con código existente | Baja | Revisar src/ai/ antes de crear |

---

## Resultado Esperado

Al finalizar esta fase:
- ✅ Arquitectura clara y documentada
- ✅ Interfaces TypeScript sin errores de compilación
- ✅ Factory funcional (sin providers registrados aún)
- ✅ ADR aprobado
- ⏭️ Listo para Fase 2 (refactor Anthropic)

---

---

## Resumen de Ejecución

### Archivos Creados (Total: 5 archivos)

```
src/ai/
├── interfaces/
│   ├── LLMProvider.ts       (95 líneas, 2.5KB)
│   ├── ProviderConfig.ts    (84 líneas, 2.1KB)
│   └── index.ts             (13 líneas, 0.4KB)
└── factory/
    └── LLMProviderFactory.ts (207 líneas, 5.6KB)

docs/
└── ADR-001-llm-factory-pattern.md (308 líneas, 8.5KB)
```

### Decisiones Técnicas Tomadas (REALES)

1. **Singleton Pattern para Factory** ✅
   - Implementado con `private constructor` y `getInstance()`
   - Instancia única global asegura configuración consistente
   - **Razón:** Evitar múltiples factories con configuraciones conflictivas

2. **Map para Registro de Providers** ✅
   - `Map<string, ProviderConstructor>` en lugar de objeto
   - **Razón:** Mejor performance, métodos nativos (has, get, delete)

3. **Interface LLMProvider con métodos obligatorios** ✅
   - `analyzeJobOffer()` y `calculateMatchScore()` obligatorios
   - `generateText()` opcional (marcado con `?`)
   - **Razón:** No todos los providers soportan generación de texto arbitraria

4. **ProviderConfig extensible con index signature** ✅
   - `[key: string]: any` permite opciones custom por provider
   - **Razón:** Cada LLM tiene opciones específicas (safe_mode, top_p, etc.)

5. **Tipos específicos por provider (AnthropicConfig, MistralConfig)** ✅
   - Extienden `ProviderConfig` con tipos específicos
   - **Razón:** IntelliSense y type-safety al configurar cada provider

6. **Exportación conveniente del singleton** ✅
   - `export const providerFactory = LLMProviderFactory.getInstance()`
   - **Razón:** Simplificar imports en código consumidor

7. **Métodos helper en Factory** ✅
   - `getRegisteredProviders()`, `isProviderRegistered()`, `getDefaultProvider()`
   - **Razón:** Útiles para debugging y UI (mostrar providers disponibles)

8. **Validación de config en createProvider** ✅
   - Verifica que `apiKey` exista antes de instanciar
   - **Razón:** Fail-fast, evitar errores crípticos en runtime

### Testing

**Compilación TypeScript:** ✅ Interfaces y factory pasan sin errores  
**Nota:** Hay errores pre-existentes en `src/ai/analyzer.ts` y `src/components/onboarding/OnboardingForm.tsx` no relacionados con esta fase.

**Tests Unitarios:** ⏭️ Se implementarán en Fase 6 (Testing & Documentación)

### Desviaciones del Plan

- ✅ **Ninguna desviación significativa**
- Todos los entregables se completaron según lo planificado
- Duración real (22 min) fue **menor** que lo estimado (30 min)
- Commits siguen conventional commits exactamente

### Próximos Pasos Confirmados

✅ **Listo para Fase 2:** Refactor Anthropic Provider  
- Todas las interfaces están definidas
- Factory funcional está lista
- ADR documentado y aprobado

---

**Status Final:** ✅ Completada  
**Duración Real:** 22 minutos (73% del tiempo estimado)  
**Fecha Completada:** 2026-01-29 10:02 GMT+1
