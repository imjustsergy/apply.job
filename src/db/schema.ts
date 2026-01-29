import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

// ==================== USERS TABLE ====================
export const users = sqliteTable('users', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	email: text('email').notNull().unique(),
	
	// Personal Info
	fullName: text('full_name').notNull(),
	phone: text('phone'),
	location: text('location'),
	
	// Profile
	headline: text('headline'), // e.g., "Full-Stack Developer"
	bio: text('bio'), // Short bio/summary
	
	// Social Links (JSON)
	socialLinks: text('social_links', { mode: 'json' }).$type<{
		linkedin?: string;
		github?: string;
		portfolio?: string;
		twitter?: string;
	}>(),
	
	// Experience (JSON array)
	experience: text('experience', { mode: 'json' }).$type<Array<{
		title: string;
		company: string;
		startDate: string;
		endDate: string | null;
		description: string;
		current: boolean;
	}>>(),
	
	// Skills (JSON array of strings)
	skills: text('skills', { mode: 'json' }).$type<string[]>(),
	
	// Education (JSON array)
	education: text('education', { mode: 'json' }).$type<Array<{
		degree: string;
		institution: string;
		year: string;
		description?: string;
	}>>(),
	
	// Projects (JSON array)
	projects: text('projects', { mode: 'json' }).$type<Array<{
		name: string;
		description: string;
		url?: string;
		tech?: string[];
	}>>(),
	
	// Timestamps
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
	updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

// ==================== JOBS TABLE ====================
export const jobs = sqliteTable('jobs', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	
	// Job Info
	title: text('title').notNull(),
	company: text('company').notNull(),
	url: text('url'),
	
	// Original offer text
	offerText: text('offer_text').notNull(),
	
	// AI Analysis Results (JSON)
	analysis: text('analysis', { mode: 'json' }).$type<{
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
	}>(),
	
	// Match Score (0-100)
	matchScore: integer('match_score'),
	
	// Status tracking
	status: text('status', { 
		enum: ['draft', 'analyzed', 'portfolio_generated', 'cv_generated', 'sent', 'interview', 'offer', 'rejected', 'archived'] 
	}).notNull().default('draft'),
	
	// Notes
	notes: text('notes'),
	
	// Timestamps
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
	updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
	appliedAt: integer('applied_at', { mode: 'timestamp' }),
});

// ==================== GENERATED ASSETS TABLE ====================
export const generatedAssets = sqliteTable('generated_assets', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	jobId: integer('job_id').notNull().references(() => jobs.id, { onDelete: 'cascade' }),
	
	// Asset Type
	type: text('type', { enum: ['portfolio', 'cv', 'cover_letter'] }).notNull(),
	
	// File paths
	htmlPath: text('html_path'),
	pdfPath: text('pdf_path'),
	
	// Generation metadata (JSON)
	metadata: text('metadata', { mode: 'json' }).$type<{
		templateUsed?: string;
		customizations?: Record<string, unknown>;
		generationTimeMs?: number;
	}>(),
	
	// Timestamps
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

// ==================== SHORTLINKS TABLE ====================
export const shortlinks = sqliteTable('shortlinks', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	
	// Short code (e.g., "a1b2c3")
	code: text('code').notNull().unique(),
	
	// Target job
	jobId: integer('job_id').notNull().references(() => jobs.id, { onDelete: 'cascade' }),
	
	// Analytics
	views: integer('views').notNull().default(0),
	lastViewedAt: integer('last_viewed_at', { mode: 'timestamp' }),
	
	// Timestamps
	createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

// ==================== RELATIONS ====================
export const usersRelations = relations(users, ({ many }) => ({
	jobs: many(jobs),
}));

export const jobsRelations = relations(jobs, ({ one, many }) => ({
	user: one(users, {
		fields: [jobs.userId],
		references: [users.id],
	}),
	generatedAssets: many(generatedAssets),
	shortlinks: many(shortlinks),
}));

export const generatedAssetsRelations = relations(generatedAssets, ({ one }) => ({
	job: one(jobs, {
		fields: [generatedAssets.jobId],
		references: [jobs.id],
	}),
}));

export const shortlinksRelations = relations(shortlinks, ({ one }) => ({
	job: one(jobs, {
		fields: [shortlinks.jobId],
		references: [jobs.id],
	}),
}));

// ==================== TYPES ====================
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type Job = typeof jobs.$inferSelect;
export type InsertJob = typeof jobs.$inferInsert;

export type GeneratedAsset = typeof generatedAssets.$inferSelect;
export type InsertGeneratedAsset = typeof generatedAssets.$inferInsert;

export type Shortlink = typeof shortlinks.$inferSelect;
export type InsertShortlink = typeof shortlinks.$inferInsert;
