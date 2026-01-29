import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
	getLLMConfig,
	validateLLMConfig,
	getProviderConfig,
	getAvailableProviders,
} from '../llm.config';

describe('llm.config', () => {
	// Store original env
	const originalEnv = { ...process.env };

	beforeEach(() => {
		// Reset to clean state
		process.env = { ...originalEnv };
	});

	afterEach(() => {
		// Restore original env
		process.env = { ...originalEnv };
	});

	describe('getLLMConfig', () => {
		it('should return config with default provider', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key';

			const config = getLLMConfig();

			expect(config.defaultProvider).toBe('anthropic');
			expect(config.providers).toBeDefined();
		});

		it('should include anthropic provider when API key is set', () => {
			process.env.ANTHROPIC_API_KEY = 'sk-ant-test-key';

			const config = getLLMConfig();

			expect(config.providers.anthropic).toBeDefined();
			expect(config.providers.anthropic?.apiKey).toBe('sk-ant-test-key');
			expect(config.providers.anthropic?.model).toBe('claude-3-5-sonnet-20241022');
			expect(config.providers.anthropic?.maxTokens).toBe(4096);
		});

		it('should include mistral provider when API key is set', () => {
			process.env.MISTRAL_API_KEY = 'test-mistral-key';

			const config = getLLMConfig();

			expect(config.providers.mistral).toBeDefined();
			expect(config.providers.mistral?.apiKey).toBe('test-mistral-key');
			expect(config.providers.mistral?.model).toBe('mistral-large-latest');
			expect(config.providers.mistral?.maxTokens).toBe(4096);
		});

		it('should respect custom model and maxTokens', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key';
			process.env.ANTHROPIC_MODEL = 'claude-3-opus-20240229';
			process.env.ANTHROPIC_MAX_TOKENS = '8192';

			const config = getLLMConfig();

			expect(config.providers.anthropic?.model).toBe('claude-3-opus-20240229');
			expect(config.providers.anthropic?.maxTokens).toBe(8192);
		});

		it('should respect DEFAULT_LLM_PROVIDER env var', () => {
			process.env.MISTRAL_API_KEY = 'test-key';
			process.env.DEFAULT_LLM_PROVIDER = 'mistral';

			const config = getLLMConfig();

			expect(config.defaultProvider).toBe('mistral');
		});

		it('should not include providers without API keys', () => {
			// No API keys set

			const config = getLLMConfig();

			expect(config.providers.anthropic).toBeUndefined();
			expect(config.providers.mistral).toBeUndefined();
			expect(config.providers.openai).toBeUndefined();
		});
	});

	describe('getProviderConfig', () => {
		it('should return config for specific provider', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key';

			const anthropicConfig = getProviderConfig('anthropic');

			expect(anthropicConfig).toBeDefined();
			expect(anthropicConfig?.apiKey).toBe('test-key');
		});

		it('should return undefined for non-configured provider', () => {
			const config = getProviderConfig('openai');

			expect(config).toBeUndefined();
		});
	});

	describe('validateLLMConfig', () => {
		it('should pass with valid default provider', () => {
			process.env.ANTHROPIC_API_KEY = 'sk-ant-test-key';
			process.env.DEFAULT_LLM_PROVIDER = 'anthropic';

			expect(() => validateLLMConfig()).not.toThrow();
		});

		it('should throw if default provider is not configured', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key'; // Only Anthropic configured
			process.env.DEFAULT_LLM_PROVIDER = 'mistral'; // But default is Mistral

			expect(() => validateLLMConfig()).toThrow(
				"Default LLM provider 'mistral' is not configured"
			);
		});

		it('should throw if no providers are configured', () => {
			// No API keys set
			process.env.DEFAULT_LLM_PROVIDER = 'anthropic';

			expect(() => validateLLMConfig()).toThrow(
				"Default LLM provider 'anthropic' is not configured"
			);
		});

		it('should throw if API key is empty', () => {
			process.env.ANTHROPIC_API_KEY = '';
			process.env.DEFAULT_LLM_PROVIDER = 'anthropic';

			expect(() => validateLLMConfig()).toThrow(
				"Default LLM provider 'anthropic' is not configured"
			);
		});

		it('should throw if API key is whitespace only', () => {
			process.env.ANTHROPIC_API_KEY = '   ';
			process.env.DEFAULT_LLM_PROVIDER = 'anthropic';

			expect(() => validateLLMConfig()).toThrow(
				"Default LLM provider 'anthropic' is not configured"
			);
		});

		it('should suggest available providers in error message', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key';
			process.env.MISTRAL_API_KEY = 'test-key-2';
			process.env.DEFAULT_LLM_PROVIDER = 'openai'; // Not configured

			expect(() => validateLLMConfig()).toThrow(/Available configured providers/);
		});
	});

	describe('getAvailableProviders', () => {
		it('should return list of configured providers', () => {
			process.env.ANTHROPIC_API_KEY = 'test-key-1';
			process.env.MISTRAL_API_KEY = 'test-key-2';

			const providers = getAvailableProviders();

			expect(providers).toContain('anthropic');
			expect(providers).toContain('mistral');
			expect(providers).toHaveLength(2);
		});

		it('should return empty array if no providers configured', () => {
			// No API keys set

			const providers = getAvailableProviders();

			expect(providers).toEqual([]);
		});
	});
});
