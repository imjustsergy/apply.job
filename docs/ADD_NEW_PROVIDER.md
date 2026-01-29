# How to Add a New LLM Provider

Step-by-step guide to add a new LLM provider to the application.

## Prerequisites

- SDK/Client library for the LLM provider
- API key for testing
- Understanding of the provider's API

## Steps

### 1. Install SDK

```bash
bun add @your-provider/sdk
```

### 2. Update Config Types

Edit `src/ai/interfaces/ProviderConfig.ts`:

```typescript
export interface YourProviderConfig extends ProviderConfig {
  apiKey: string;
  model?: string;
  // Add provider-specific options
}
```

### 3. Create Provider Class

Create `src/ai/providers/YourProvider.ts`:

```typescript
import type { LLMProvider, JobAnalysisResult } from '../interfaces';
import type { YourProviderConfig } from '../interfaces/ProviderConfig';
import type { User } from '../../db/schema';

export class YourProvider implements LLMProvider {
  readonly name = 'yourprovider';
  readonly model: string;
  readonly maxTokens: number;
  
  private client: YourProviderSDK;
  
  constructor(config: YourProviderConfig) {
    if (!config.apiKey) throw new Error('API key required');
    this.client = new YourProviderSDK({ apiKey: config.apiKey });
    this.model = config.model || 'default-model';
    this.maxTokens = config.maxTokens || 4096;
  }
  
  async analyzeJobOffer(offerText: string): Promise<JobAnalysisResult> {
    // Implement using provider's API
  }
  
  async calculateMatchScore(analysis: JobAnalysisResult, user: User): Promise<number> {
    // Implement using provider's API
  }
}
```

### 4. Add Tests

Create `src/ai/providers/__tests__/YourProvider.test.ts`:

```typescript
import { describe, it, expect, vi } from 'vitest';
import { YourProvider } from '../YourProvider';

vi.mock('@your-provider/sdk', () => ({
  YourProviderSDK: vi.fn().mockImplementation(() => ({
    // Mock implementation
  }))
}));

describe('YourProvider', () => {
  it('should implement LLMProvider interface', () => {
    const provider = new YourProvider({ apiKey: 'test' });
    expect(provider).toHaveProperty('analyzeJobOffer');
    expect(provider).toHaveProperty('calculateMatchScore');
  });
});
```

### 5. Update llm.config.ts

Add to `src/config/llm.config.ts`:

```typescript
// YourProvider
if (process.env.YOUR_PROVIDER_API_KEY && process.env.YOUR_PROVIDER_API_KEY.trim() !== '') {
  config.providers.yourprovider = {
    apiKey: process.env.YOUR_PROVIDER_API_KEY,
    model: process.env.YOUR_PROVIDER_MODEL || 'default-model',
    maxTokens: parseInt(process.env.YOUR_PROVIDER_MAX_TOKENS || '4096', 10),
  };
}
```

### 6. Register in Factory

Edit `src/ai/analyzer.ts`:

```typescript
import { YourProvider } from './providers/YourProvider';

providerFactory.registerProvider('yourprovider', YourProvider);
```

### 7. Update .env.example

```env
# Your Provider
YOUR_PROVIDER_API_KEY=...
YOUR_PROVIDER_MODEL=default-model
YOUR_PROVIDER_MAX_TOKENS=4096
```

### 8. Export Provider

Add to `src/ai/providers/index.ts`:

```typescript
export { YourProvider } from './YourProvider';
```

### 9. Test Integration

```bash
bun test src/ai/providers/__tests__/YourProvider.test.ts
bun test # All tests
```

### 10. Update Documentation

- Add provider to `src/ai/providers/README.md`
- Update `docs/LLM_PROVIDERS.md`

## Checklist

- [ ] SDK installed
- [ ] Provider class created
- [ ] Implements LLMProvider interface
- [ ] Tests written (11+ tests recommended)
- [ ] Config updated
- [ ] Registered in factory
- [ ] .env.example updated
- [ ] All tests passing
- [ ] Documentation updated

## Example: Mistral Provider

See `src/ai/providers/MistralProvider.ts` for a complete working example.

Estimated time: **30-60 minutes**
