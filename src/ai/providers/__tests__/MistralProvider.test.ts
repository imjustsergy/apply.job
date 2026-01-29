import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MistralProvider } from '../MistralProvider';
import type { JobAnalysisResult } from '../../interfaces';
import type { User } from '../../../db/schema';

// Mock Mistral SDK
vi.mock('@mistralai/mistralai', () => {
	return {
		Mistral: vi.fn().mockImplementation(() => ({
			chat: {
				complete: vi.fn(),
			},
		})),
	};
});

describe('MistralProvider', () => {
	const mockConfig = {
		apiKey: 'test-mistral-key',
		model: 'mistral-large-latest',
		maxTokens: 4096,
	};

	let provider: MistralProvider;

	beforeEach(() => {
		vi.clearAllMocks();
		provider = new MistralProvider(mockConfig);
	});

	describe('constructor', () => {
		it('should create instance with valid config', () => {
			expect(provider).toBeInstanceOf(MistralProvider);
			expect(provider.name).toBe('mistral');
			expect(provider.model).toBe(mockConfig.model);
			expect(provider.maxTokens).toBe(mockConfig.maxTokens);
		});

		it('should use default model and maxTokens if not provided', () => {
			const defaultProvider = new MistralProvider({
				apiKey: 'test-mistral-key',
			});

			expect(defaultProvider.model).toBe('mistral-large-latest');
			expect(defaultProvider.maxTokens).toBe(4096);
		});

		it('should throw error if API key is missing', () => {
			expect(() => new MistralProvider({ apiKey: '' })).toThrow(
				'Mistral API key is required'
			);
		});
	});

	describe('analyzeJobOffer', () => {
		it('should analyze job offer and return structured result', async () => {
			const mockResponse = {
				choices: [
					{
						message: {
							content: JSON.stringify({
								requirements: {
									required: ['Python', 'Django'],
									preferred: ['PostgreSQL'],
									nice_to_have: ['Docker'],
								},
								responsibilities: ['Develop backend APIs', 'Write tests'],
								benefits: ['Remote work', 'Health insurance'],
								salary: { min: 60000, max: 90000, currency: 'USD' },
								remote: true,
								workLocation: 'Remote',
								techStack: ['Python', 'Django', 'PostgreSQL'],
							}),
						},
					},
				],
			};

			// Mock the Mistral SDK response
			const mockComplete = vi.fn().mockResolvedValue(mockResponse);
			(provider as any).client.chat.complete = mockComplete;

			const result = await provider.analyzeJobOffer('Sample job offer text');

			expect(mockComplete).toHaveBeenCalledWith(
				expect.objectContaining({
					model: mockConfig.model,
					maxTokens: mockConfig.maxTokens,
					messages: expect.arrayContaining([
						expect.objectContaining({
							role: 'user',
						}),
					]),
				})
			);

			expect(result).toMatchObject({
				requirements: expect.objectContaining({
					required: expect.arrayContaining(['Python', 'Django']),
				}),
				responsibilities: expect.any(Array),
				benefits: expect.any(Array),
				remote: true,
			});
		});

		it('should throw error if API response is invalid', async () => {
			const mockResponse = {
				choices: [
					{
						message: {
							content: null, // Invalid content
						},
					},
				],
			};

			(provider as any).client.chat.complete = vi.fn().mockResolvedValue(mockResponse);

			await expect(provider.analyzeJobOffer('Sample text')).rejects.toThrow(
				'Failed to analyze job offer with Mistral'
			);
		});

		it('should throw error if API call fails', async () => {
			(provider as any).client.chat.complete = vi
				.fn()
				.mockRejectedValue(new Error('API Error'));

			await expect(provider.analyzeJobOffer('Sample text')).rejects.toThrow(
				'Failed to analyze job offer with Mistral'
			);
		});
	});

	describe('calculateMatchScore', () => {
		const mockAnalysis: JobAnalysisResult = {
			requirements: {
				required: ['Python', 'Django'],
				preferred: ['PostgreSQL'],
				nice_to_have: ['Docker'],
			},
			responsibilities: ['Build backend'],
			benefits: ['Remote work'],
			remote: true,
			techStack: ['Python', 'Django'],
		};

		const mockUser: User = {
			id: 'user-1',
			email: 'test@example.com',
			password_hash: 'hash',
			skills: ['Python', 'Django', 'PostgreSQL'],
			experience: ['5 years as Backend Developer'],
			created_at: new Date(),
			updated_at: new Date(),
			verified: true,
			preferred_llm_provider: null,
		};

		it('should calculate match score using API', async () => {
			const mockResponse = {
				choices: [
					{
						message: {
							content: JSON.stringify({
								score: 90,
								reasoning: {
									requiredMatch: ['Python', 'Django'],
									requiredMissing: [],
									preferredMatch: ['PostgreSQL'],
									strengthSummary: 'Excellent match',
									gapsSummary: 'No significant gaps',
								},
							}),
						},
					},
				],
			};

			(provider as any).client.chat.complete = vi.fn().mockResolvedValue(mockResponse);

			const score = await provider.calculateMatchScore(mockAnalysis, mockUser);

			expect(score).toBe(90);
		});

		it('should fall back to simple calculation if API fails', async () => {
			(provider as any).client.chat.complete = vi
				.fn()
				.mockRejectedValue(new Error('API Error'));

			const score = await provider.calculateMatchScore(mockAnalysis, mockUser);

			// Should return a number between 0-100
			expect(score).toBeGreaterThanOrEqual(0);
			expect(score).toBeLessThanOrEqual(100);
			expect(typeof score).toBe('number');
		});

		it('should calculate simple match score correctly', () => {
			const requirements = {
				required: ['Python', 'Django'],
				preferred: ['PostgreSQL'],
				nice_to_have: ['Docker'],
			};
			const userSkills = ['Python', 'Django', 'PostgreSQL'];

			// Call private method via any cast (for testing only)
			const score = (provider as any).calculateSimpleMatchScore(requirements, userSkills);

			expect(score).toBeGreaterThan(0);
			expect(score).toBeLessThanOrEqual(100);
		});
	});

	describe('LLMProvider interface compliance', () => {
		it('should implement all required LLMProvider properties', () => {
			expect(provider).toHaveProperty('name');
			expect(provider).toHaveProperty('model');
			expect(provider).toHaveProperty('maxTokens');
		});

		it('should implement all required LLMProvider methods', () => {
			expect(provider.analyzeJobOffer).toBeInstanceOf(Function);
			expect(provider.calculateMatchScore).toBeInstanceOf(Function);
		});
	});
});
