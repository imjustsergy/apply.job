import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AnthropicProvider } from '../AnthropicProvider';
import type { JobAnalysisResult } from '../../interfaces';
import type { User } from '../../../db/schema';

// Mock Anthropic SDK
vi.mock('@anthropic-ai/sdk', () => {
	return {
		default: vi.fn().mockImplementation(() => ({
			messages: {
				create: vi.fn(),
			},
		})),
	};
});

describe('AnthropicProvider', () => {
	const mockConfig = {
		apiKey: 'sk-ant-test-key',
		model: 'claude-3-5-sonnet-20241022',
		maxTokens: 4096,
	};

	let provider: AnthropicProvider;

	beforeEach(() => {
		vi.clearAllMocks();
		provider = new AnthropicProvider(mockConfig);
	});

	describe('constructor', () => {
		it('should create instance with valid config', () => {
			expect(provider).toBeInstanceOf(AnthropicProvider);
			expect(provider.name).toBe('anthropic');
			expect(provider.model).toBe(mockConfig.model);
			expect(provider.maxTokens).toBe(mockConfig.maxTokens);
		});

		it('should use default model and maxTokens if not provided', () => {
			const defaultProvider = new AnthropicProvider({
				apiKey: 'sk-ant-test-key',
			});

			expect(defaultProvider.model).toBe('claude-3-5-sonnet-20241022');
			expect(defaultProvider.maxTokens).toBe(4096);
		});

		it('should throw error if API key is missing', () => {
			expect(() => new AnthropicProvider({ apiKey: '' })).toThrow(
				'Anthropic API key is required'
			);
		});
	});

	describe('analyzeJobOffer', () => {
		it('should analyze job offer and return structured result', async () => {
			const mockResponse = {
				content: [
					{
						type: 'text',
						text: JSON.stringify({
							requirements: {
								required: ['TypeScript', 'React'],
								preferred: ['Node.js'],
								nice_to_have: ['GraphQL'],
							},
							responsibilities: ['Build UI', 'Write tests'],
							benefits: ['Remote work', 'Health insurance'],
							salary: { min: 50000, max: 80000, currency: 'USD' },
							remote: true,
							workLocation: 'Remote',
							techStack: ['TypeScript', 'React', 'Node.js'],
						}),
					},
				],
			};

			// Mock the Anthropic SDK response
			const mockCreate = vi.fn().mockResolvedValue(mockResponse);
			(provider as any).client.messages.create = mockCreate;

			const result = await provider.analyzeJobOffer('Sample job offer text');

			expect(mockCreate).toHaveBeenCalledWith(
				expect.objectContaining({
					model: mockConfig.model,
					max_tokens: mockConfig.maxTokens,
					messages: expect.arrayContaining([
						expect.objectContaining({
							role: 'user',
						}),
					]),
				})
			);

			expect(result).toMatchObject({
				requirements: expect.objectContaining({
					required: expect.arrayContaining(['TypeScript', 'React']),
				}),
				responsibilities: expect.any(Array),
				benefits: expect.any(Array),
				remote: true,
			});
		});

		it('should throw error if API response is invalid', async () => {
			const mockResponse = {
				content: [
					{
						type: 'image', // Invalid type
						source: { type: 'base64', media_type: 'image/png', data: '' },
					},
				],
			};

			(provider as any).client.messages.create = vi.fn().mockResolvedValue(mockResponse);

			await expect(provider.analyzeJobOffer('Sample text')).rejects.toThrow(
				'Failed to analyze job offer with Anthropic'
			);
		});

		it('should throw error if API call fails', async () => {
			(provider as any).client.messages.create = vi
				.fn()
				.mockRejectedValue(new Error('API Error'));

			await expect(provider.analyzeJobOffer('Sample text')).rejects.toThrow(
				'Failed to analyze job offer with Anthropic'
			);
		});
	});

	describe('calculateMatchScore', () => {
		const mockAnalysis: JobAnalysisResult = {
			requirements: {
				required: ['TypeScript', 'React'],
				preferred: ['Node.js'],
				nice_to_have: ['GraphQL'],
			},
			responsibilities: ['Build UI'],
			benefits: ['Remote work'],
			remote: true,
			techStack: ['TypeScript', 'React'],
		};

		const mockUser: User = {
			id: 'user-1',
			email: 'test@example.com',
			password_hash: 'hash',
			skills: ['TypeScript', 'React', 'Node.js'],
			experience: ['3 years as Frontend Developer'],
			created_at: new Date(),
			updated_at: new Date(),
			verified: true,
			preferred_llm_provider: null,
		};

		it('should calculate match score using API', async () => {
			const mockResponse = {
				content: [
					{
						type: 'text',
						text: JSON.stringify({
							score: 85,
							reasoning: {
								requiredMatch: ['TypeScript', 'React'],
								requiredMissing: [],
								preferredMatch: ['Node.js'],
								strengthSummary: 'Strong match',
								gapsSummary: 'No major gaps',
							},
						}),
					},
				],
			};

			(provider as any).client.messages.create = vi.fn().mockResolvedValue(mockResponse);

			const score = await provider.calculateMatchScore(mockAnalysis, mockUser);

			expect(score).toBe(85);
		});

		it('should fall back to simple calculation if API fails', async () => {
			(provider as any).client.messages.create = vi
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
				required: ['TypeScript', 'React'],
				preferred: ['Node.js'],
				nice_to_have: ['GraphQL'],
			};
			const userSkills = ['TypeScript', 'React', 'Node.js'];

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
