import type { User } from '../../db/schema';

/**
 * Job analysis result structure
 * Represents parsed information from a job offer
 */
export interface JobAnalysisResult {
	requirements: {
		required: string[];
		preferred: string[];
		nice_to_have: string[];
	};
	responsibilities: string[];
	benefits: string[];
	salary?: {
		min?: number;
		max?: number;
		currency?: string;
	};
	remote: boolean;
	workLocation?: string;
	techStack: string[];
}

/**
 * Base interface for all LLM providers
 * 
 * Any LLM service (Anthropic, Mistral, OpenAI, etc.) must implement this interface
 * to be compatible with the application's Factory Pattern.
 * 
 * @example
 * ```typescript
 * class AnthropicProvider implements LLMProvider {
 *   readonly name = 'anthropic';
 *   readonly model = 'claude-3-5-sonnet-20241022';
 *   readonly maxTokens = 4096;
 *   
 *   async analyzeJobOffer(offerText: string): Promise<JobAnalysisResult> {
 *     // Implementation using Anthropic SDK
 *   }
 *   
 *   async calculateMatchScore(analysis: JobAnalysisResult, user: User): Promise<number> {
 *     // Implementation using Anthropic SDK
 *   }
 * }
 * ```
 */
export interface LLMProvider {
	/**
	 * Provider name (e.g., 'anthropic', 'mistral', 'openai')
	 * Used for identification and logging
	 */
	readonly name: string;

	/**
	 * Model identifier (e.g., 'claude-3-5-sonnet-20241022', 'mistral-large-latest')
	 * Specific to each provider
	 */
	readonly model: string;

	/**
	 * Maximum tokens for responses
	 * Provider-specific limits apply
	 */
	readonly maxTokens: number;

	/**
	 * Analyze a job offer text and extract structured information
	 * 
	 * @param offerText - Raw job offer text (HTML, plain text, or markdown)
	 * @returns Structured analysis with requirements, responsibilities, etc.
	 * @throws Error if analysis fails or response is invalid
	 */
	analyzeJobOffer(offerText: string): Promise<JobAnalysisResult>;

	/**
	 * Calculate match score between user profile and job requirements
	 * 
	 * @param analysis - Job analysis result from analyzeJobOffer
	 * @param userProfile - User profile with skills and experience
	 * @returns Match score between 0-100
	 * @throws Error if calculation fails
	 */
	calculateMatchScore(analysis: JobAnalysisResult, userProfile: User): Promise<number>;

	/**
	 * Optional: Generate arbitrary text from a prompt
	 * Used for advanced features (cover letters, email templates, etc.)
	 * 
	 * @param prompt - Text prompt for generation
	 * @returns Generated text
	 */
	generateText?(prompt: string): Promise<string>;
}
