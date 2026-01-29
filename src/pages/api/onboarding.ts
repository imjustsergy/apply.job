import type { APIRoute } from 'astro';
import { completeOnboardingSchema } from '../../lib/validations';
import { createUser, getUserByEmail } from '../../db/helpers';

export const POST: APIRoute = async ({ request }) => {
	try {
		// Parse request body
		const body = await request.json();

		// Validate with Zod
		const validation = completeOnboardingSchema.safeParse(body);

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

		const data = validation.data;

		// Check if user already exists
		const existingUser = await getUserByEmail(data.email);
		if (existingUser) {
			return new Response(
				JSON.stringify({
					error: 'User with this email already exists',
				}),
				{
					status: 409,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Create user
		const user = await createUser({
			email: data.email,
			fullName: data.fullName,
			phone: data.phone,
			location: data.location,
			headline: data.headline,
			bio: data.bio,
			socialLinks: data.socialLinks || {},
			experience: data.experience,
			skills: data.skills,
			education: data.education,
			projects: data.projects || [],
		});

		return new Response(
			JSON.stringify({
				success: true,
				userId: user.id,
			}),
			{
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Onboarding error:', error);
		return new Response(
			JSON.stringify({
				error: 'Internal server error',
			}),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
