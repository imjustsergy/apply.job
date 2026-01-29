import Anthropic from '@anthropic-ai/sdk';
import type { LLMProvider, JobAnalysisResult } from '../interfaces';
import type { AnthropicConfig } from '../interfaces/ProviderConfig';
import type { User } from '../../db/schema';
import { analyzeJobPrompt, generateMatchScorePrompt } from '../prompts/analyze-job';

/**
 * Internal types for Anthropic API responses
 */
interface MatchScoreResult {
	score: number;
	reasoning: {
		requiredMatch: string[];
		requiredMissing: string[];
		preferredMatch: string[];
		strengthSummary: string;
		gapsSummary: string;
	};
}

/**
 * Anthropic Claude LLM Provider
 * 
 * Implements the LLMProvider interface using Anthropic's Claude API.
 * Supports job offer analysis and match score calculation.
 * 
 * @example
 * ```typescript
 * const provider = new AnthropicProvider({
 *   apiKey: process.env.ANTHROPIC_API_KEY!,
 *   model: 'claude-3-5-sonnet-20241022',
 *   maxTokens: 4096
 * });
 * 
 * const analysis = await provider.analyzeJobOffer(offerText);
 * const score = await provider.calculateMatchScore(analysis, userProfile);
 * ```
 */
export class AnthropicProvider implements LLMProvider {
	/**
	 * Provider identifier
	 */
	readonly name = 'anthropic';

	/**
	 * Claude model being used
	 */
	readonly model: string;

	/**
	 * Maximum tokens for responses
	 */
	readonly maxTokens: number;

	/**
	 * Anthropic SDK client instance
	 */
	private client: Anthropic;

	/**
	 * Create a new Anthropic provider instance
	 * 
	 * @param config - Provider configuration
	 * @throws Error if API key is missing or invalid
	 */
	constructor(config: AnthropicConfig) {
		if (!config.apiKey) {
			throw new Error('Anthropic API key is required');
		}

		this.client = new Anthropic({
			apiKey: config.apiKey,
		});

		this.model = config.model || 'claude-3-5-sonnet-20241022';
		this.maxTokens = config.maxTokens || 4096;
	}

	/**
	 * Analyze a job offer using Claude AI
	 * 
	 * Extracts structured information from raw job offer text:
	 * - Requirements (required, preferred, nice-to-have)
	 * - Responsibilities
	 * - Benefits
	 * - Salary range
	 * - Remote work policy
	 * - Tech stack
	 * 
	 * @param offerText - Raw job offer text (HTML, plain text, or markdown)
	 * @returns Structured job analysis
	 * @throws Error if API call fails or response is invalid
	 */
	async analyzeJobOffer(offerText: string): Promise<JobAnalysisResult> {
		try {
			const message = await this.client.messages.create({
				model: this.model,
				max_tokens: this.maxTokens,
				messages: [
					{
						role: 'user',
						content: analyzeJobPrompt(offerText),
					},
				],
			});

			// Extract text from response
			const content = message.content[0];
			if (!content || content.type !== 'text') {
				throw new Error('Unexpected response type from Claude');
			}

			// Parse JSON response
			const analysis = JSON.parse(content.text) as JobAnalysisResult;

			return analysis;
		} catch (error) {
			console.error('[AnthropicProvider] Error analyzing job offer:', error);
			throw new Error('Failed to analyze job offer with Anthropic');
		}
	}

	/**
	 * Calculate match score between user profile and job requirements
	 * 
	 * Uses Claude to analyze the fit between:
	 * - User's skills vs job requirements
	 * - User's experience vs job responsibilities
	 * 
	 * Returns a score from 0-100 with reasoning.
	 * Falls back to simple calculation if API fails.
	 * 
	 * @param analysis - Job analysis result from analyzeJobOffer
	 * @param userProfile - User profile with skills and experience
	 * @returns Match score (0-100)
	 */
	async calculateMatchScore(
		analysis: JobAnalysisResult,
		userProfile: User
	): Promise<number> {
		try {
			const message = await this.client.messages.create({
				model: this.model,
				max_tokens: 1024,
				messages: [
					{
						role: 'user',
						content: generateMatchScorePrompt(
							analysis.requirements,
							userProfile.skills || [],
							userProfile.experience || []
						),
					},
				],
			});

			// Extract text from response
			const content = message.content[0];
			if (!content || content.type !== 'text') {
				throw new Error('Unexpected response type from Claude');
			}

			// Parse JSON response
			const result = JSON.parse(content.text) as MatchScoreResult;

			return Math.round(result.score);
		} catch (error) {
			console.error('[AnthropicProvider] Error calculating match score:', error);
			
			// Fallback to simple calculation
			console.log('[AnthropicProvider] Falling back to simple match calculation');
			return this.calculateSimpleMatchScore(
				analysis.requirements,
				userProfile.skills || []
			);
		}
	}

	/**
	 * Fallback simple match score calculation
	 * 
	 * Used when API fails or rate limits are hit.
	 * Calculates based on keyword matching:
	 * - Required skills: 60% weight
	 * - Preferred skills: 25% weight
	 * - Nice-to-have skills: 10% weight
	 * - Baseline: 5%
	 * 
	 * @param requirements - Job requirements
	 * @param userSkills - User's skills
	 * @returns Match score (0-100)
	 * @private
	 */
	private calculateSimpleMatchScore(
		requirements: { required: string[]; preferred: string[]; nice_to_have: string[] },
		userSkills: string[]
	): number {
		const userSkillsLower = userSkills.map((s) => s.toLowerCase());

		// Count matches
		const requiredMatches = requirements.required.filter((req) =>
			userSkillsLower.some(
				(skill) => skill.includes(req.toLowerCase()) || req.toLowerCase().includes(skill)
			)
		).length;

		const preferredMatches = requirements.preferred.filter((pref) =>
			userSkillsLower.some(
				(skill) => skill.includes(pref.toLowerCase()) || pref.toLowerCase().includes(skill)
			)
		).length;

		const niceToHaveMatches = requirements.nice_to_have.filter((nice) =>
			userSkillsLower.some(
				(skill) => skill.includes(nice.toLowerCase()) || nice.toLowerCase().includes(skill)
			)
		).length;

		// Calculate weighted score
		const requiredScore =
			requirements.required.length > 0
				? (requiredMatches / requirements.required.length) * 60
				: 60;

		const preferredScore =
			requirements.preferred.length > 0
				? (preferredMatches / requirements.preferred.length) * 25
				: 25;

		const niceToHaveScore =
			requirements.nice_to_have.length > 0
				? (niceToHaveMatches / requirements.nice_to_have.length) * 10
				: 10;

		return Math.round(requiredScore + preferredScore + niceToHaveScore + 5); // +5 for baseline experience
	}
}
