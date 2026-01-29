/**
 * @deprecated This file is deprecated as of Phase 2 (LLM Factory Pattern)
 * 
 * Use the LLMProviderFactory instead:
 * 
 * ```typescript
 * import { providerFactory } from './factory/LLMProviderFactory';
 * import { AnthropicProvider } from './providers/AnthropicProvider';
 * 
 * providerFactory.registerProvider('anthropic', AnthropicProvider);
 * const provider = providerFactory.createProvider('anthropic', {
 *   apiKey: process.env.ANTHROPIC_API_KEY!
 * });
 * 
 * const analysis = await provider.analyzeJobOffer(offerText);
 * ```
 * 
 * This file is kept for backward compatibility but should not be used in new code.
 * It will be removed in a future version.
 */

import Anthropic from '@anthropic-ai/sdk';

// Initialize Anthropic client (legacy)
const anthropic = new Anthropic({
	apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export default anthropic;

// Default model configuration (legacy)
export const DEFAULT_MODEL = 'claude-3-5-sonnet-20241022';
export const DEFAULT_MAX_TOKENS = 4096;
