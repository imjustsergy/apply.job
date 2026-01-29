# ADR-001: LLM Factory Pattern

**Status:** ✅ Accepted  
**Date:** 2026-01-29  
**Authors:** Claudito 🦀  
**Decision:** Implement Factory Pattern + Strategy Pattern for LLM provider abstraction

---

## Context

### Problem Statement

The current codebase is **tightly coupled** to Anthropic's Claude API:

```typescript
// src/ai/client.ts - BEFORE
import Anthropic from '@anthropic-ai/sdk';
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});
```

This creates several problems:

1. **No extensibility** - Adding Mistral, OpenAI, or other providers requires refactoring the entire codebase
2. **Hard to test** - No abstraction makes mocking difficult
3. **Vendor lock-in** - Business logic is mixed with provider-specific API calls
4. **No flexibility** - Users cannot choose their preferred LLM
5. **Cost optimization impossible** - Cannot switch providers based on cost/performance

### Business Requirements

- Support **multiple LLM providers** (Anthropic, Mistral, OpenAI, etc.)
- Allow **dynamic provider selection** per user or per request
- Enable **A/B testing** of different LLMs
- Provide **fallback mechanisms** when a provider fails
- Keep **backward compatibility** (don't break existing functionality)

---

## Decision

Implement **Factory Pattern** combined with **Strategy Pattern** to abstract LLM providers.

### Architecture Overview

```
┌──────────────────────────────────────────────────┐
│         LLMProviderFactory (Singleton)           │
│                                                   │
│  - registerProvider(name, class)                 │
│  - createProvider(name?, config?)                │
│  - setDefaultProvider(name)                      │
└────────────────────┬─────────────────────────────┘
                     │
                     │ creates
                     ▼
         ┌───────────────────────┐
         │    LLMProvider        │ ◄─── Interface (Strategy)
         │                       │
         │ + analyzeJobOffer()   │
         │ + calculateMatchScore()│
         └───────────────────────┘
                     △
                     │ implements
        ┌────────────┼────────────┐
        │            │            │
┌───────┴───────┐  ┌─┴─────────┐  ┌────┴──────┐
│  Anthropic    │  │  Mistral  │  │  OpenAI   │
│  Provider     │  │  Provider │  │  Provider │
└───────────────┘  └───────────┘  └───────────┘
```

### Key Components

#### 1. **LLMProvider Interface** (Strategy Pattern)
Defines the contract all providers must implement:

```typescript
interface LLMProvider {
  readonly name: string;
  readonly model: string;
  readonly maxTokens: number;
  
  analyzeJobOffer(offerText: string): Promise<JobAnalysisResult>;
  calculateMatchScore(analysis: JobAnalysisResult, user: User): Promise<number>;
  generateText?(prompt: string): Promise<string>; // Optional
}
```

**Rationale:**
- **Abstraction:** Business logic doesn't know which LLM is being used
- **Interchangeability:** Swap providers without changing code
- **Testability:** Easy to create mock implementations

#### 2. **LLMProviderFactory** (Factory Pattern + Singleton)
Centralized creation and registration of providers:

```typescript
class LLMProviderFactory {
  private static instance: LLMProviderFactory;
  private providers: Map<string, ProviderConstructor>;
  
  static getInstance(): LLMProviderFactory { ... }
  registerProvider(name: string, providerClass: ProviderConstructor): void { ... }
  createProvider(name?: string, config?: ProviderConfig): LLMProvider { ... }
}
```

**Rationale:**
- **Singleton:** Only one factory instance needed globally
- **Registry Pattern:** Dynamic registration allows adding providers at runtime
- **Encapsulation:** Hides instantiation logic

#### 3. **ProviderConfig Interface**
Flexible configuration for each provider:

```typescript
interface ProviderConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
  [key: string]: any; // Provider-specific options
}
```

**Rationale:**
- **Base options** common to all providers
- **Extensible** with custom options per provider
- **Type-safe** with TypeScript

---

## Alternatives Considered

### Alternative 1: Direct Instantiation
```typescript
// Rejected approach
const provider = new AnthropicProvider();
```

**Pros:**
- Simple, straightforward
- No factory complexity

**Cons:**
- ❌ Tight coupling to specific provider
- ❌ No centralized registration
- ❌ Harder to manage configuration
- ❌ No dynamic selection

### Alternative 2: Service Locator Pattern
```typescript
const provider = ServiceLocator.get('llm-provider');
```

**Pros:**
- Centralized service management
- Dynamic lookup

**Cons:**
- ❌ More complex than needed
- ❌ Harder to type-check
- ❌ Overkill for this use case

### Alternative 3: Dependency Injection Container
```typescript
container.register('llmProvider', AnthropicProvider);
const provider = container.resolve('llmProvider');
```

**Pros:**
- Industry-standard approach
- Great for large applications

**Cons:**
- ❌ Adds heavy dependency (inversify, tsyringe, etc.)
- ❌ Overkill for our scale
- ❌ Steeper learning curve

**Decision Rationale:**  
Factory Pattern is the **simplest solution** that solves all our problems without over-engineering.

---

## Consequences

### Positive ✅

1. **Extensibility**
   - Adding a new provider takes <30 minutes
   - Just implement `LLMProvider` interface and register in factory

2. **Flexibility**
   - Users can choose their preferred LLM
   - Dynamic switching per request
   - A/B testing different providers

3. **Cost Optimization**
   - Use cheaper providers for simple tasks
   - Premium providers for complex analysis

4. **Resilience**
   - Automatic fallback if a provider fails
   - No single point of failure

5. **Testability**
   - Easy to mock providers for tests
   - Unit tests don't need real API calls

6. **Maintainability**
   - Changes to one provider don't affect others
   - Clear separation of concerns

### Negative ⚠️

1. **Initial Complexity**
   - More files and abstractions than direct usage
   - **Mitigation:** Good documentation and examples

2. **Learning Curve**
   - New developers need to understand the pattern
   - **Mitigation:** ADR + comprehensive docs

3. **Potential Over-abstraction**
   - If we only ever use Anthropic, this is overkill
   - **Mitigation:** Roadmap includes 3+ providers, so justified

4. **Prompt Compatibility**
   - Different LLMs may need different prompts
   - **Mitigation:** Create prompt templates per provider (future work)

5. **Response Format Differences**
   - Each provider returns slightly different JSON
   - **Mitigation:** Robust parsers with validation

---

## Implementation Plan

### Phase 1: Architecture ✅ (Current)
- ✅ Define `LLMProvider` interface
- ✅ Define `ProviderConfig` types
- ✅ Create `LLMProviderFactory` skeleton
- ✅ Write this ADR

### Phase 2: Refactor Anthropic (Next)
- Convert existing Anthropic code to `AnthropicProvider`
- Implement `LLMProvider` interface
- Register in factory
- Migrate `analyzer.ts` to use factory

### Phase 3: Add Mistral Provider
- Install Mistral SDK
- Create `MistralProvider` implementing `LLMProvider`
- Register in factory
- Test compatibility

### Phase 4: Generic Configuration
- Environment variables for all providers
- Default provider selection
- Validation on startup

### Phase 5: Dynamic Selection
- User preference storage (DB)
- UI for provider selection
- Fallback mechanism

### Phase 6: Testing & Documentation
- Comprehensive test suite
- Provider addition guide
- Performance benchmarks

---

## Success Metrics

- ✅ At least **2 providers** working (Anthropic + Mistral)
- ✅ **Zero breaking changes** to existing functionality
- ✅ Test coverage **>80%** for provider code
- ✅ Adding new provider takes **<30 minutes**
- ✅ Documentation complete (API docs + guides)

---

## Related Documents

- `src/ai/interfaces/LLMProvider.ts` - Interface definition
- `src/ai/factory/LLMProviderFactory.ts` - Factory implementation
- `docs/LLM_PROVIDERS.md` - Technical guide (created in Phase 6)
- `docs/ADD_NEW_PROVIDER.md` - Tutorial (created in Phase 6)

---

## References

- [Factory Pattern](https://refactoring.guru/design-patterns/factory-method)
- [Strategy Pattern](https://refactoring.guru/design-patterns/strategy)
- [Anthropic API](https://docs.anthropic.com/)
- [Mistral API](https://docs.mistral.ai/)

---

**Reviewed by:** N/A (solo project)  
**Approved date:** 2026-01-29  
**Status:** ✅ Implemented (Phase 1 complete)
