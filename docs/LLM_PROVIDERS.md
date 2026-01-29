# LLM Providers Technical Guide

## Overview

This application uses a **Factory Pattern** to abstract different LLM (Large Language Model) providers, allowing seamless switching between Anthropic Claude, Mistral AI, OpenAI, and future providers.

## Architecture

```
┌──────────────────────────────────────────────────┐
│         LLMProviderFactory (Singleton)           │
│  - registerProvider(name, class)                 │
│  - createProvider(name?, config?)                │
└────────────────────┬─────────────────────────────┘
                     │ creates
                     ▼
         ┌───────────────────────┐
         │    LLMProvider        │ ◄─── Interface
         ├───────────────────────┤
         │ + analyzeJobOffer()   │
         │ + calculateMatchScore()│
         └───────────────────────┘
                     △ implements
        ┌────────────┼────────────┐
        │            │            │
┌───────┴───────┐  ┌─┴─────────┐  ┌────┴──────┐
│  Anthropic    │  │  Mistral  │  │  Future   │
│  Provider     │  │  Provider │  │  Providers│
└───────────────┘  └───────────┘  └───────────┘
```

## Configuration

### Environment Variables

```env
# Default provider
DEFAULT_LLM_PROVIDER=anthropic

# Anthropic Claude
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
ANTHROPIC_MAX_TOKENS=4096

# Mistral AI
MISTRAL_API_KEY=...
MISTRAL_MODEL=mistral-large-latest
MISTRAL_MAX_TOKENS=4096
```

### Centralized Config

All configuration is managed in `src/config/llm.config.ts`:

```typescript
import { getLLMConfig, validateLLMConfig } from './config/llm.config';

// Validate configuration at startup
validateLLMConfig();

// Get config
const config = getLLMConfig();
console.log(config.defaultProvider); // 'anthropic'
console.log(config.providers.anthropic); // { apiKey, model, maxTokens }
```

## Usage

### Via Factory (Recommended)

```typescript
import { providerFactory } from './ai/factory/LLMProviderFactory';

// Use default provider
const provider = providerFactory.createProvider();
const analysis = await provider.analyzeJobOffer(offerText);

// Use specific provider
const mistral = providerFactory.createProvider('mistral', {
  apiKey: process.env.MISTRAL_API_KEY!
});
```

### Direct Instantiation

```typescript
import { AnthropicProvider } from './ai/providers';

const provider = new AnthropicProvider({
  apiKey: process.env.ANTHROPIC_API_KEY!,
  model: 'claude-3-5-sonnet-20241022'
});
```

## Available Providers

### Anthropic (Claude)
- **Model:** `claude-3-5-sonnet-20241022`
- **Max Tokens:** 4096
- **Best for:** Complex analysis, nuanced understanding
- **Cost:** Medium-high

### Mistral AI
- **Model:** `mistral-large-latest`
- **Max Tokens:** 4096
- **Best for:** Fast responses, cost-effective
- **Cost:** Lower than Claude

## Testing

```bash
# All tests
bun test

# Provider-specific tests
bun test src/ai/providers/__tests__/AnthropicProvider.test.ts
bun test src/ai/providers/__tests__/MistralProvider.test.ts

# Config tests
bun test src/config/__tests__/llm.config.test.ts
```

## See Also

- [Adding a New Provider](./ADD_NEW_PROVIDER.md)
- [Providers README](../src/ai/providers/README.md)
- [ADR-001: Factory Pattern](./ADR-001-llm-factory-pattern.md)
