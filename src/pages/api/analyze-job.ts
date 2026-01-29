import type { APIRoute } from 'astro';
import { z } from 'zod';
import { analyzeJobAndMatch } from '../../ai/analyzer';
import { getUserById, createJob } from '../../db/helpers';

const analyzeJobSchema = z.object({
	userId: z.number(),
	title: z.string().min(1, 'Job title is required'),
	company: z.string().min(1, 'Company name is required'),
	url: z.string().url('Invalid URL').optional().or(z.literal('')),
	offerText: z.string().min(50, 'Job description is too short'),
});

// Simple rate limiting (in-memory, resets on server restart)
const rateLimits = new Map<number, { count: number; resetAt: number }>();
const RATE_LIMIT = 10; // 10 requests per hour
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in milliseconds

function checkRateLimit(userId: number): boolean {
	const now = Date.now();
	const userLimit = rateLimits.get(userId);

	if (!userLimit || now > userLimit.resetAt) {
		// Reset or initialize
		rateLimits.set(userId, {
			count: 1,
			resetAt: now + RATE_LIMIT_WINDOW,
		});
		return true;
	}

	if (userLimit.count >= RATE_LIMIT) {
		return false;
	}

	userLimit.count++;
	return true;
}

export const POST: APIRoute = async ({ request }) => {
	try {
		// Parse and validate request
		const body = await request.json();
		const validation = analyzeJobSchema.safeParse(body);

		if (!validation.success) {
			return new Response(
				JSON.stringify({
					error: 'Validation failed',
					details: validation.error.errors,
				}),
				{
					status: 400,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		const { userId, title, company, url, offerText } = validation.data;

		// Check rate limit
		if (!checkRateLimit(userId)) {
			return new Response(
				JSON.stringify({
					error: 'Rate limit exceeded. Please try again later.',
				}),
				{
					status: 429,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Get user profile
		const user = await getUserById(userId);
		if (!user) {
			return new Response(
				JSON.stringify({
					error: 'User not found',
				}),
				{
					status: 404,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Analyze job with AI
		const { analysis, matchScore } = await analyzeJobAndMatch(offerText, user);

		// Create job record
		const job = await createJob({
			userId,
			title,
			company,
			url: url || undefined,
			offerText,
			analysis,
			matchScore,
			status: 'analyzed',
		});

		return new Response(
			JSON.stringify({
				success: true,
				job: {
					id: job.id,
					title: job.title,
					company: job.company,
					matchScore: job.matchScore,
					analysis: job.analysis,
					status: job.status,
				},
			}),
			{
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Job analysis error:', error);

		// Check if it's an API error
		if (error instanceof Error) {
			if (error.message.includes('API key')) {
				return new Response(
					JSON.stringify({
						error: 'AI service configuration error',
					}),
					{
						status: 500,
						headers: { 'Content-Type': 'application/json' },
					}
				);
			}
		}

		return new Response(
			JSON.stringify({
				error: 'Failed to analyze job offer',
			}),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
