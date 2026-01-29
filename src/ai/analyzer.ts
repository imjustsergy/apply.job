import { providerFactory } from './factory/LLMProviderFactory';
import { AnthropicProvider, MistralProvider } from './providers';
import { getLLMConfig, validateLLMConfig } from '../config/llm.config';
import type { User } from '../db/schema';
import type { JobAnalysisResult } from './interfaces';

// Register providers on module load
providerFactory.registerProvider('anthropic', AnthropicProvider);
providerFactory.registerProvider('mistral', MistralProvider);

// Validate configuration
try {
	validateLLMConfig();
	const config = getLLMConfig();
	providerFactory.setDefaultProvider(config.defaultProvider);
} catch (error) {
	console.error('[LLM Config] Configuration error:', error);
	// Fall back to anthropic if validation fails
	providerFactory.setDefaultProvider('anthropic');
}

/**
 * Get the configured LLM provider instance
 * Uses centralized configuration from src/config/llm.config.ts
 * 
 * @returns LLM provider instance
 * @private
 */
function getProvider() {
	const config = getLLMConfig();
	const providerName = config.defaultProvider;
	const providerConfig = config.providers[providerName];

	if (!providerConfig) {
		throw new Error(
			`Provider '${providerName}' not configured. ` +
				`Please set ${providerName.toUpperCase()}_API_KEY in your .env file.`
		);
	}

	return providerFactory.createProvider(providerName, providerConfig);
}

/**
 * Analyze a job offer using the configured LLM provider
 * 
 * @param offerText - Raw job offer text
 * @returns Structured job analysis
 */
export async function analyzeJobOffer(offerText: string): Promise<JobAnalysisResult> {
	const provider = getProvider();
	return provider.analyzeJobOffer(offerText);
}

/**
 * Calculate match score between user profile and job requirements
 * 
 * @param analysis - Job analysis result from analyzeJobOffer
 * @param userProfile - User profile with skills and experience
 * @returns Match score (0-100)
 */
export async function calculateMatchScore(
	analysis: JobAnalysisResult,
	userProfile: User
): Promise<number> {
	const provider = getProvider();
	return provider.calculateMatchScore(analysis, userProfile);
}

/**
 * Complete job analysis with match score
 * Convenience function that combines both operations
 * 
 * @param offerText - Raw job offer text
 * @param userProfile - User profile with skills and experience
 * @returns Object with analysis and match score
 */
export async function analyzeJobAndMatch(
	offerText: string,
	userProfile: User
): Promise<{
	analysis: JobAnalysisResult;
	matchScore: number;
}> {
	const analysis = await analyzeJobOffer(offerText);
	const matchScore = await calculateMatchScore(analysis, userProfile);

	return {
		analysis,
		matchScore,
	};
}
