/**
 * LLM Provider Configuration
 * 
 * Centralized configuration for all LLM providers.
 * Reads from environment variables and validates configuration.
 */

/**
 * Configuration for a single LLM provider
 */
export interface LLMProviderConfig {
	apiKey: string;
	model?: string;
	maxTokens?: number;
}

/**
 * Complete LLM configuration
 */
export interface LLMConfig {
	defaultProvider: string;
	providers: {
		anthropic?: LLMProviderConfig;
		mistral?: LLMProviderConfig;
		openai?: LLMProviderConfig;
		[key: string]: LLMProviderConfig | undefined;
	};
}

/**
 * Get LLM configuration from environment variables
 * 
 * Reads all configured LLM providers and their settings.
 * Only includes providers that have an API key configured.
 * 
 * @returns Complete LLM configuration
 * 
 * @example
 * ```typescript
 * const config = getLLMConfig();
 * console.log(config.defaultProvider); // 'anthropic'
 * console.log(config.providers.anthropic?.model); // 'claude-3-5-sonnet-20241022'
 * ```
 */
export function getLLMConfig(): LLMConfig {
	const config: LLMConfig = {
		defaultProvider: process.env.DEFAULT_LLM_PROVIDER || 'anthropic',
		providers: {},
	};

	// Anthropic (Claude)
	if (process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY.trim() !== '') {
		config.providers.anthropic = {
			apiKey: process.env.ANTHROPIC_API_KEY,
			model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
			maxTokens: parseInt(process.env.ANTHROPIC_MAX_TOKENS || '4096', 10),
		};
	}

	// Mistral AI
	if (process.env.MISTRAL_API_KEY && process.env.MISTRAL_API_KEY.trim() !== '') {
		config.providers.mistral = {
			apiKey: process.env.MISTRAL_API_KEY,
			model: process.env.MISTRAL_MODEL || 'mistral-large-latest',
			maxTokens: parseInt(process.env.MISTRAL_MAX_TOKENS || '4096', 10),
		};
	}

	// OpenAI (future support)
	if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim() !== '') {
		config.providers.openai = {
			apiKey: process.env.OPENAI_API_KEY,
			model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
			maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '4096', 10),
		};
	}

	return config;
}

/**
 * Get configuration for a specific provider
 * 
 * @param providerName - Name of the provider (e.g., 'anthropic', 'mistral')
 * @returns Provider configuration or undefined if not configured
 * 
 * @example
 * ```typescript
 * const anthropicConfig = getProviderConfig('anthropic');
 * if (anthropicConfig) {
 *   const provider = new AnthropicProvider(anthropicConfig);
 * }
 * ```
 */
export function getProviderConfig(providerName: string): LLMProviderConfig | undefined {
	const config = getLLMConfig();
	return config.providers[providerName];
}

/**
 * Validate LLM configuration
 * 
 * Ensures that the default provider is properly configured.
 * Throws an error if the default provider has no API key set.
 * 
 * @throws Error if default provider is not configured
 * 
 * @example
 * ```typescript
 * try {
 *   validateLLMConfig();
 *   console.log('LLM configuration is valid');
 * } catch (error) {
 *   console.error('LLM configuration error:', error.message);
 *   process.exit(1);
 * }
 * ```
 */
export function validateLLMConfig(): void {
	const config = getLLMConfig();
	const defaultProvider = config.defaultProvider;

	if (!config.providers[defaultProvider]) {
		const availableProviders = Object.keys(config.providers);
		const suggestion =
			availableProviders.length > 0
				? `Available configured providers: ${availableProviders.join(', ')}`
				: 'No providers are configured. Please set at least one API key.';

		throw new Error(
			`Default LLM provider '${defaultProvider}' is not configured.\n` +
				`Please set ${defaultProvider.toUpperCase()}_API_KEY in your .env file.\n` +
				suggestion
		);
	}

	// Note: Additional validation of API key format is not needed here
	// because getLLMConfig() already filters out empty keys
}

/**
 * Get list of available (configured) providers
 * 
 * @returns Array of provider names that have API keys configured
 * 
 * @example
 * ```typescript
 * const providers = getAvailableProviders();
 * console.log(providers); // ['anthropic', 'mistral']
 * ```
 */
export function getAvailableProviders(): string[] {
	const config = getLLMConfig();
	return Object.keys(config.providers);
}
