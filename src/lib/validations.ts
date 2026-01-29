import { z } from 'zod';

// Step 1: Personal Info
export const personalInfoSchema = z.object({
	fullName: z.string().min(2, 'Name must be at least 2 characters'),
	email: z.string().email('Please enter a valid email'),
	phone: z.string().optional(),
	location: z.string().min(2, 'Please enter your location'),
	headline: z.string().min(5, 'Headline must be at least 5 characters'),
	bio: z.string().min(20, 'Bio must be at least 20 characters'),
});

// Step 2: Experience
export const experienceItemSchema = z.object({
	title: z.string().min(2, 'Job title is required'),
	company: z.string().min(2, 'Company name is required'),
	startDate: z.string().regex(/^\d{4}-\d{2}$/, 'Format: YYYY-MM'),
	endDate: z.string().regex(/^\d{4}-\d{2}$/, 'Format: YYYY-MM').nullable(),
	description: z.string().min(20, 'Please describe your role'),
	current: z.boolean().default(false),
});

export const experienceSchema = z.object({
	experience: z.array(experienceItemSchema).min(1, 'Add at least one experience'),
});

// Step 3: Skills
export const skillsSchema = z.object({
	skills: z.array(z.string()).min(3, 'Add at least 3 skills'),
});

// Step 4: Education
export const educationItemSchema = z.object({
	degree: z.string().min(2, 'Degree/Certification is required'),
	institution: z.string().min(2, 'Institution name is required'),
	year: z.string().regex(/^\d{4}$/, 'Format: YYYY'),
	description: z.string().optional(),
});

export const educationSchema = z.object({
	education: z.array(educationItemSchema).min(1, 'Add at least one education entry'),
});

// Step 5: Projects & Social Links
export const projectItemSchema = z.object({
	name: z.string().min(2, 'Project name is required'),
	description: z.string().min(10, 'Please describe the project'),
	url: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
	tech: z.array(z.string()).optional(),
});

export const projectsAndSocialSchema = z.object({
	projects: z.array(projectItemSchema).optional(),
	socialLinks: z.object({
		linkedin: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
		github: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
		portfolio: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
		twitter: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
	}).optional(),
});

// Complete onboarding schema
export const completeOnboardingSchema = personalInfoSchema
	.merge(experienceSchema)
	.merge(skillsSchema)
	.merge(educationSchema)
	.merge(projectsAndSocialSchema);

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Skills = z.infer<typeof skillsSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type Education = z.infer<typeof educationSchema>;
export type ProjectItem = z.infer<typeof projectItemSchema>;
export type ProjectsAndSocial = z.infer<typeof projectsAndSocialSchema>;
export type CompleteOnboarding = z.infer<typeof completeOnboardingSchema>;
