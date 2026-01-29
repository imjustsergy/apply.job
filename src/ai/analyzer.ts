import anthropic, { DEFAULT_MODEL, DEFAULT_MAX_TOKENS } from './client';
import { analyzeJobPrompt, generateMatchScorePrompt } from './prompts/analyze-job';
import type { User } from '../db/schema';

interface JobAnalysisResult {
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
 * Analyze a job offer using Claude AI
 */
export async function analyzeJobOffer(offerText: string): Promise<JobAnalysisResult> {
	try {
		const message = await anthropic.messages.create({
			model: DEFAULT_MODEL,
			max_tokens: DEFAULT_MAX_TOKENS,
			messages: [
				{
					role: 'user',
					content: analyzeJobPrompt(offerText),
				},
			],
		});

		// Extract text from response
		const content = message.content[0];
		if (content.type !== 'text') {
			throw new Error('Unexpected response type from Claude');
		}

		// Parse JSON response
		const analysis = JSON.parse(content.text) as JobAnalysisResult;

		return analysis;
	} catch (error) {
		console.error('Error analyzing job offer:', error);
		throw new Error('Failed to analyze job offer');
	}
}

/**
 * Calculate match score between user profile and job requirements
 */
export async function calculateMatchScore(
	analysis: JobAnalysisResult,
	userProfile: User
): Promise<number> {
	try {
		const message = await anthropic.messages.create({
			model: DEFAULT_MODEL,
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
		if (content.type !== 'text') {
			throw new Error('Unexpected response type from Claude');
		}

		// Parse JSON response
		const result = JSON.parse(content.text) as MatchScoreResult;

		return Math.round(result.score);
	} catch (error) {
		console.error('Error calculating match score:', error);
		// Fallback to simple calculation if AI fails
		return calculateSimpleMatchScore(analysis.requirements, userProfile.skills || []);
	}
}

/**
 * Fallback simple match score calculation
 */
function calculateSimpleMatchScore(
	requirements: { required: string[]; preferred: string[]; nice_to_have: string[] },
	userSkills: string[]
): number {
	const userSkillsLower = userSkills.map((s) => s.toLowerCase());

	// Count matches
	const requiredMatches = requirements.required.filter((req) =>
		userSkillsLower.some((skill) => skill.includes(req.toLowerCase()) || req.toLowerCase().includes(skill))
	).length;

	const preferredMatches = requirements.preferred.filter((pref) =>
		userSkillsLower.some((skill) => skill.includes(pref.toLowerCase()) || pref.toLowerCase().includes(skill))
	).length;

	const niceToHaveMatches = requirements.nice_to_have.filter((nice) =>
		userSkillsLower.some((skill) => skill.includes(nice.toLowerCase()) || nice.toLowerCase().includes(skill))
	).length;

	// Calculate weighted score
	const requiredScore = requirements.required.length > 0
		? (requiredMatches / requirements.required.length) * 60
		: 60;

	const preferredScore = requirements.preferred.length > 0
		? (preferredMatches / requirements.preferred.length) * 25
		: 25;

	const niceToHaveScore = requirements.nice_to_have.length > 0
		? (niceToHaveMatches / requirements.nice_to_have.length) * 10
		: 10;

	return Math.round(requiredScore + preferredScore + niceToHaveScore + 5); // +5 for baseline experience
}

/**
 * Complete job analysis with match score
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
