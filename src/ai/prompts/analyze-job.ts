export function analyzeJobPrompt(offerText: string): string {
	return `You are an expert job offer analyzer. Analyze the following job description and extract structured information.

Job Offer:
${offerText}

Please analyze this job offer and provide a JSON response with the following structure:
{
  "requirements": {
    "required": ["skill1", "skill2", ...],
    "preferred": ["skill3", "skill4", ...],
    "nice_to_have": ["skill5", "skill6", ...]
  },
  "responsibilities": ["responsibility1", "responsibility2", ...],
  "benefits": ["benefit1", "benefit2", ...],
  "salary": {
    "min": number or null,
    "max": number or null,
    "currency": "EUR" | "USD" | "GBP" | null
  },
  "remote": boolean,
  "workLocation": "City, Country" or null,
  "techStack": ["technology1", "technology2", ...]
}

Guidelines:
- Extract actual skills/technologies mentioned, not generic descriptions
- Categorize requirements into required, preferred, or nice-to-have based on context
- Identify specific technical stack mentioned (programming languages, frameworks, tools)
- Parse salary information if available (convert to numbers, detect currency)
- Determine if the position is remote, hybrid, or on-site
- Extract key responsibilities as concise bullet points
- List benefits mentioned (health insurance, vacation, learning budget, etc.)

Return ONLY valid JSON, no additional text or markdown.`;
}

export function generateMatchScorePrompt(
	requirements: {
		required: string[];
		preferred: string[];
		nice_to_have: string[];
	},
	userSkills: string[],
	userExperience: Array<{
		title: string;
		company: string;
		description: string;
	}>
): string {
	return `You are an expert career counselor. Calculate how well a candidate matches a job position.

Job Requirements:
Required Skills: ${requirements.required.join(', ')}
Preferred Skills: ${requirements.preferred.join(', ')}
Nice-to-Have: ${requirements.nice_to_have.join(', ')}

Candidate Profile:
Skills: ${userSkills.join(', ')}
Recent Experience:
${userExperience.map((exp) => `- ${exp.title} at ${exp.company}: ${exp.description}`).join('\n')}

Calculate a match score (0-100) based on:
1. Coverage of required skills (weight: 60%)
2. Coverage of preferred skills (weight: 25%)
3. Coverage of nice-to-have skills (weight: 10%)
4. Relevant experience alignment (weight: 5%)

Return ONLY a JSON object with this exact structure:
{
  "score": number (0-100),
  "reasoning": {
    "requiredMatch": ["matched skill1", "matched skill2"],
    "requiredMissing": ["missing skill1"],
    "preferredMatch": ["matched skill3"],
    "strengthSummary": "brief 1-2 sentence summary",
    "gapsSummary": "brief 1-2 sentence summary"
  }
}

Be realistic but fair in scoring. Return ONLY valid JSON.`;
}
