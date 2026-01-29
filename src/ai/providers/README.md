# LLM Providers

This directory contains implementations of LLM (Large Language Model) providers for the job application platform.

## Available Providers

### 1. Anthropic (Claude)
**File:** `AnthropicProvider.ts`  
**Model:** `claude-3-5-sonnet-20241022` (default)  
**Status:** ✅ Fully implemented

```typescript
import { AnthropicProvider } from './providers';

const provider = new AnthropicProvider({
  apiKey: process.env.ANTHROPIC_API_KEY!,
  model: 'claude-3-5-sonnet-20241022',
  maxTokens: 4096
});

const analysis = await provider.analyzeJobOffer(offerText);
const score = await provider.calculateMatchScore(analysis, userProfile);
```

### 2. Mistral AI
**File:** `MistralProvider.ts`  
**Model:** `mistral-large-latest` (default)  
**Status:** ✅ Fully implemented

```typescript
import { MistralProvider } from './providers';

const provider = new MistralProvider({
  apiKey: process.env.MISTRAL_API_KEY!,
  model: 'mistral-large-latest',
  maxTokens: 4096
});

const analysis = await provider.analyzeJobOffer(offerText);
const score = await provider.calculateMatchScore(analysis, userProfile);
```

## How to Use

### Via Factory (Recommended)

```typescript
import { providerFactory } from '../factory/LLMProviderFactory';

// Get default provider (Anthropic)
const provider = providerFactory.createProvider();

// Get specific provider
const mistral = providerFactory.createProvider('mistral', {
  apiKey: process.env.MISTRAL_API_KEY!
});

const anthropic = providerFactory.createProvider('anthropic', {
  apiKey: process.env.ANTHROPIC_API_KEY!
});
```

### Direct Instantiation

```typescript
import { AnthropicProvider, MistralProvider } from './providers';

const anthropic = new AnthropicProvider({ apiKey: '...' });
const mistral = new MistralProvider({ apiKey: '...' });
```

## Differences Between Providers

| Feature | Anthropic | Mistral |
|---------|-----------|---------|
| SDK | `@anthropic-ai/sdk` | `@mistralai/mistralai` |
| API Method | `messages.create()` | `chat.complete()` |
| Response Path | `content[0].text` | `choices[0].message.content` |
| Default Model | `claude-3-5-sonnet-20241022` | `mistral-large-latest` |
| Max Tokens | 4096 | 4096 |
| Prompts | ✅ Shared | ✅ Shared |

**Note:** Both providers use the **same prompts** from `src/ai/prompts/analyze-job.ts`. No prompt adaptation needed.

## Adding a New Provider

See `docs/ADD_NEW_PROVIDER.md` for a step-by-step guide.

Quick checklist:
1. Create `YourProvider.ts` implementing `LLMProvider` interface
2. Add tests in `__tests__/YourProvider.test.ts`
3. Export in `index.ts`
4. Register in `analyzer.ts` or your initialization code
5. Update this README

## Testing

```bash
# Test all providers
bun test src/ai/providers

# Test specific provider
bun test src/ai/providers/__tests__/AnthropicProvider.test.ts
bun test src/ai/providers/__tests__/MistralProvider.test.ts
```

## Architecture

All providers implement the `LLMProvider` interface:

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

This ensures:
- ✅ Consistent API across all providers
- ✅ Easy to swap providers
- ✅ Type-safe usage
- ✅ Testable with mocks

## Environment Variables

```env
# Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# Mistral
MISTRAL_API_KEY=...

# Default provider (optional)
DEFAULT_LLM_PROVIDER=anthropic
```

## Future Providers

Planned:
- [ ] OpenAI (GPT-4, GPT-4 Turbo)
- [ ] Google Gemini
- [ ] Cohere
- [ ] Local models (Ollama)

See `LLMS_MASTER_PLAN.md` for roadmap.
