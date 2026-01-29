import type { APIRoute } from 'astro';
import { z } from 'zod';
import { getJobById, createJobShortlink, updateJob } from '../../db/helpers';

const generatePortfolioSchema = z.object({
	jobId: z.number(),
});

export const POST: APIRoute = async ({ request }) => {
	try {
		// Parse and validate request
		const body = await request.json();
		const validation = generatePortfolioSchema.safeParse(body);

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

		const { jobId } = validation.data;

		// Get job with relations
		const job = await getJobById(jobId);
		if (!job) {
			return new Response(
				JSON.stringify({
					error: 'Job not found',
				}),
				{
					status: 404,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Check if shortlink already exists
		let shortlink = job.shortlinks?.[0];

		if (!shortlink) {
			// Create new shortlink
			shortlink = await createJobShortlink(jobId);
		}

		// Update job status
		await updateJob(jobId, {
			status: 'portfolio_generated',
		});

		// Generate portfolio URL
		const portfolioUrl = `${import.meta.env.PUBLIC_APP_URL || 'http://localhost:4321'}/apply/${shortlink.code}`;

		return new Response(
			JSON.stringify({
				success: true,
				shortcode: shortlink.code,
				portfolioUrl,
			}),
			{
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Portfolio generation error:', error);
		return new Response(
			JSON.stringify({
				error: 'Failed to generate portfolio',
			}),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
