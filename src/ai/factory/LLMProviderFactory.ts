import type { LLMProvider } from '../interfaces/LLMProvider';
import type { ProviderConfig } from '../interfaces/ProviderConfig';

/**
 * Constructor type for LLM providers
 * Allows the factory to instantiate providers dynamically
 */
type ProviderConstructor = new (config: ProviderConfig) => LLMProvider;

/**
 * Singleton Factory for creating LLM provider instances
 * 
 * This factory implements:
 * - Singleton Pattern: Only one factory instance exists globally
 * - Factory Pattern: Creates provider instances without exposing instantiation logic
 * - Registry Pattern: Allows dynamic registration of new providers
 * 
 * @example
 * ```typescript
 * // Get factory instance
 * const factory = LLMProviderFactory.getInstance();
 * 
 * // Register a new provider
 * factory.registerProvider('anthropic', AnthropicProvider);
 * 
 * // Create provider instance
 * const provider = factory.createProvider('anthropic', {
 *   apiKey: process.env.ANTHROPIC_API_KEY!
 * });
 * 
 * // Use provider
 * const analysis = await provider.analyzeJobOffer(offerText);
 * ```
 */
export class LLMProviderFactory {
	/**
	 * Singleton instance
	 */
	private static instance: LLMProviderFactory;

	/**
	 * Registry of provider constructors
	 * Maps provider names to their constructor functions
	 */
	private providers: Map<string, ProviderConstructor>;

	/**
	 * Default provider name (used when no provider specified)
	 * Can be set via environment variable: DEFAULT_LLM_PROVIDER
	 */
	private defaultProvider: string | null = null;

	/**
	 * Private constructor enforces Singleton pattern
	 */
	private constructor() {
		this.providers = new Map();
	}

	/**
	 * Get the singleton instance of the factory
	 * 
	 * @returns The factory instance
	 */
	public static getInstance(): LLMProviderFactory {
		if (!LLMProviderFactory.instance) {
			LLMProviderFactory.instance = new LLMProviderFactory();
		}
		return LLMProviderFactory.instance;
	}

	/**
	 * Register a new provider in the factory
	 * 
	 * @param name - Provider identifier (e.g., 'anthropic', 'mistral')
	 * @param providerClass - Constructor for the provider
	 * @throws Error if provider with same name already registered
	 * 
	 * @example
	 * ```typescript
	 * factory.registerProvider('anthropic', AnthropicProvider);
	 * factory.registerProvider('mistral', MistralProvider);
	 * ```
	 */
	public registerProvider(name: string, providerClass: ProviderConstructor): void {
		if (this.providers.has(name)) {
			console.warn(`Provider '${name}' is already registered. Overwriting...`);
		}
		this.providers.set(name, providerClass);
	}

	/**
	 * Set the default provider to use when none is specified
	 * 
	 * @param name - Provider name to use as default
	 * @throws Error if provider is not registered
	 */
	public setDefaultProvider(name: string): void {
		if (!this.providers.has(name)) {
			throw new Error(
				`Cannot set default provider '${name}': provider not registered. ` +
				`Available providers: ${Array.from(this.providers.keys()).join(', ')}`
			);
		}
		this.defaultProvider = name;
	}

	/**
	 * Create a provider instance
	 * 
	 * @param name - Provider name (optional, uses default if not specified)
	 * @param config - Provider configuration (API key, model, etc.)
	 * @returns Instance of the requested provider
	 * @throws Error if provider is not registered or config is invalid
	 * 
	 * @example
	 * ```typescript
	 * // Use specific provider
	 * const anthropic = factory.createProvider('anthropic', {
	 *   apiKey: process.env.ANTHROPIC_API_KEY!
	 * });
	 * 
	 * // Use default provider
	 * const defaultProvider = factory.createProvider(undefined, {
	 *   apiKey: process.env.DEFAULT_API_KEY!
	 * });
	 * ```
	 */
	public createProvider(name?: string, config?: ProviderConfig): LLMProvider {
		// Determine which provider to use
		const providerName = name || this.defaultProvider;

		if (!providerName) {
			throw new Error(
				'No provider specified and no default provider set. ' +
				'Call setDefaultProvider() or provide a provider name.'
			);
		}

		// Get provider constructor
		const ProviderClass = this.providers.get(providerName);

		if (!ProviderClass) {
			throw new Error(
				`Provider '${providerName}' not registered. ` +
				`Available providers: ${Array.from(this.providers.keys()).join(', ')}`
			);
		}

		// Validate config
		if (!config || !config.apiKey) {
			throw new Error(
				`Invalid configuration for provider '${providerName}': ` +
				'apiKey is required'
			);
		}

		// Create and return instance
		try {
			return new ProviderClass(config);
		} catch (error) {
			throw new Error(
				`Failed to create provider '${providerName}': ${error instanceof Error ? error.message : 'Unknown error'}`
			);
		}
	}

	/**
	 * Get list of registered provider names
	 * 
	 * @returns Array of provider names
	 */
	public getRegisteredProviders(): string[] {
		return Array.from(this.providers.keys());
	}

	/**
	 * Check if a provider is registered
	 * 
	 * @param name - Provider name to check
	 * @returns True if provider is registered
	 */
	public isProviderRegistered(name: string): boolean {
		return this.providers.has(name);
	}

	/**
	 * Get the current default provider name
	 * 
	 * @returns Default provider name or null if not set
	 */
	public getDefaultProvider(): string | null {
		return this.defaultProvider;
	}
}

/**
 * Export singleton instance for convenience
 * 
 * @example
 * ```typescript
 * import { providerFactory } from './factory/LLMProviderFactory';
 * 
 * const provider = providerFactory.createProvider('anthropic', config);
 * ```
 */
export const providerFactory = LLMProviderFactory.getInstance();
