/**
 * Base configuration for LLM providers
 * 
 * Each provider can extend this with custom options
 */
export interface ProviderConfig {
	/**
	 * API key for the provider
	 * Required for authentication
	 */
	apiKey: string;

	/**
	 * Model to use (optional, providers have defaults)
	 * Examples: 'claude-3-5-sonnet-20241022', 'mistral-large-latest'
	 */
	model?: string;

	/**
	 * Maximum tokens for responses (optional)
	 * Default values are provider-specific
	 */
	maxTokens?: number;

	/**
	 * Temperature for response generation (0-1)
	 * Lower = more deterministic, Higher = more creative
	 * Default: provider-specific (usually 0.7-1.0)
	 */
	temperature?: number;

	/**
	 * Custom options specific to each provider
	 * Examples: streaming, top_p, frequency_penalty, etc.
	 */
	[key: string]: any;
}

/**
 * Anthropic-specific configuration
 */
export interface AnthropicConfig extends ProviderConfig {
	/**
	 * Anthropic API key (starts with 'sk-ant-')
	 */
	apiKey: string;

	/**
	 * Claude model identifier
	 * @default 'claude-3-5-sonnet-20241022'
	 */
	model?: string;

	/**
	 * Max tokens (Anthropic limit: 4096 for most models)
	 * @default 4096
	 */
	maxTokens?: number;
}

/**
 * Mistral-specific configuration
 */
export interface MistralConfig extends ProviderConfig {
	/**
	 * Mistral API key
	 */
	apiKey: string;

	/**
	 * Mistral model identifier
	 * @default 'mistral-large-latest'
	 */
	model?: string;

	/**
	 * Max tokens (Mistral limit varies by model)
	 * @default 4096
	 */
	maxTokens?: number;

	/**
	 * Enable safe mode (content filtering)
	 * @default false
	 */
	safeMode?: boolean;
}

/**
 * OpenAI-specific configuration (future use)
 */
export interface OpenAIConfig extends ProviderConfig {
	/**
	 * OpenAI API key (starts with 'sk-')
	 */
	apiKey: string;

	/**
	 * GPT model identifier
	 * @default 'gpt-4-turbo-preview'
	 */
	model?: string;

	/**
	 * Organization ID (optional)
	 */
	organization?: string;

	/**
	 * Top P sampling (0-1)
	 */
	top_p?: number;

	/**
	 * Frequency penalty (-2.0 to 2.0)
	 */
	frequency_penalty?: number;

	/**
	 * Presence penalty (-2.0 to 2.0)
	 */
	presence_penalty?: number;
}
