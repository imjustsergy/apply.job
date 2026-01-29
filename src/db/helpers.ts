import { eq, desc } from 'drizzle-orm';
import { db } from './client';
import {
	users,
	jobs,
	generatedAssets,
	shortlinks,
	type InsertUser,
	type InsertJob,
	type InsertGeneratedAsset,
	type InsertShortlink,
} from './schema';

// ==================== USER HELPERS ====================

export async function createUser(data: InsertUser) {
	const [user] = await db.insert(users).values(data).returning();
	return user;
}

export async function getUserById(id: number) {
	return db.query.users.findFirst({
		where: eq(users.id, id),
	});
}

export async function getUserByEmail(email: string) {
	return db.query.users.findFirst({
		where: eq(users.email, email),
	});
}

export async function updateUser(id: number, data: Partial<InsertUser>) {
	const [user] = await db
		.update(users)
		.set({ ...data, updatedAt: new Date() })
		.where(eq(users.id, id))
		.returning();
	return user;
}

export async function deleteUser(id: number) {
	await db.delete(users).where(eq(users.id, id));
}

// ==================== JOB HELPERS ====================

export async function createJob(data: InsertJob) {
	const [job] = await db.insert(jobs).values(data).returning();
	return job;
}

export async function getJobById(id: number) {
	return db.query.jobs.findFirst({
		where: eq(jobs.id, id),
		with: {
			user: true,
			generatedAssets: true,
			shortlinks: true,
		},
	});
}

export async function getJobsByUserId(userId: number) {
	return db.query.jobs.findMany({
		where: eq(jobs.userId, userId),
		orderBy: [desc(jobs.createdAt)],
		with: {
			generatedAssets: true,
			shortlinks: true,
		},
	});
}

export async function updateJob(id: number, data: Partial<InsertJob>) {
	const [job] = await db
		.update(jobs)
		.set({ ...data, updatedAt: new Date() })
		.where(eq(jobs.id, id))
		.returning();
	return job;
}

export async function deleteJob(id: number) {
	await db.delete(jobs).where(eq(jobs.id, id));
}

// ==================== GENERATED ASSET HELPERS ====================

export async function createGeneratedAsset(data: InsertGeneratedAsset) {
	const [asset] = await db.insert(generatedAssets).values(data).returning();
	return asset;
}

export async function getGeneratedAssetsByJobId(jobId: number) {
	return db.query.generatedAssets.findMany({
		where: eq(generatedAssets.jobId, jobId),
		orderBy: [desc(generatedAssets.createdAt)],
	});
}

export async function deleteGeneratedAsset(id: number) {
	await db.delete(generatedAssets).where(eq(generatedAssets.id, id));
}

// ==================== SHORTLINK HELPERS ====================

export async function createShortlink(data: InsertShortlink) {
	const [shortlink] = await db.insert(shortlinks).values(data).returning();
	return shortlink;
}

export async function getShortlinkByCode(code: string) {
	return db.query.shortlinks.findFirst({
		where: eq(shortlinks.code, code),
		with: {
			job: {
				with: {
					user: true,
					generatedAssets: true,
				},
			},
		},
	});
}

export async function incrementShortlinkViews(code: string) {
	const shortlink = await getShortlinkByCode(code);
	if (!shortlink) return null;

	const [updated] = await db
		.update(shortlinks)
		.set({
			views: shortlink.views + 1,
			lastViewedAt: new Date(),
		})
		.where(eq(shortlinks.code, code))
		.returning();
	
	return updated;
}

export async function deleteShortlink(id: number) {
	await db.delete(shortlinks).where(eq(shortlinks.id, id));
}

// ==================== UTILITY HELPERS ====================

/**
 * Generate a random shortcode (6 characters alphanumeric)
 */
export function generateShortcode(): string {
	const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
	let code = '';
	for (let i = 0; i < 6; i++) {
		code += chars.charAt(Math.floor(Math.random() * chars.length));
	}
	return code;
}

/**
 * Create a shortlink for a job
 */
export async function createJobShortlink(jobId: number) {
	let code = generateShortcode();
	let attempts = 0;
	const maxAttempts = 10;

	// Ensure uniqueness
	while (attempts < maxAttempts) {
		const existing = await getShortlinkByCode(code);
		if (!existing) break;
		code = generateShortcode();
		attempts++;
	}

	if (attempts === maxAttempts) {
		throw new Error('Failed to generate unique shortcode');
	}

	return createShortlink({
		code,
		jobId,
		views: 0,
	});
}
