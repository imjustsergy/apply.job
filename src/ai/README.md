## AI Integration - Job Analysis

This module handles AI-powered job offer analysis using Claude (Anthropic).

### Components

#### `client.ts`
- Initializes the Anthropic SDK client
- Exports default model configuration

#### `prompts/analyze-job.ts`
- Prompt templates for job analysis
- Prompt templates for match score calculation

#### `analyzer.ts`
- `analyzeJobOffer(offerText)` - Analyzes a job description and extracts structured data
- `calculateMatchScore(analysis, userProfile)` - Calculates how well user matches the job
- `analyzeJobAndMatch(offerText, userProfile)` - Complete analysis pipeline

### API Endpoint

**POST `/api/analyze-job`**

Request body:
```json
{
  "userId": 1,
  "title": "Senior Full-Stack Developer",
  "company": "TechCorp",
  "url": "https://jobs.example.com/123",
  "offerText": "We are looking for..."
}
```

Response:
```json
{
  "success": true,
  "job": {
    "id": 1,
    "title": "Senior Full-Stack Developer",
    "company": "TechCorp",
    "matchScore": 85,
    "analysis": {
      "requirements": {
        "required": ["JavaScript", "React", "Node.js"],
        "preferred": ["TypeScript", "AWS"],
        "nice_to_have": ["GraphQL"]
      },
      "responsibilities": [...],
      "benefits": [...],
      "salary": { "min": 60000, "max": 80000, "currency": "EUR" },
      "remote": true,
      "techStack": ["React", "Node.js", "PostgreSQL"]
    }
  }
}
```

### Rate Limiting

- 10 requests per hour per user
- In-memory tracking (resets on server restart)
- Returns 429 status when limit exceeded

### Error Handling

- Validates input with Zod
- Graceful fallback for match score calculation if AI fails
- Returns appropriate error codes and messages

### Environment Variables

```
ANTHROPIC_API_KEY=your_api_key_here
```

### Usage Example

```typescript
import { analyzeJobAndMatch } from './ai/analyzer';
import { getUserById } from './db/helpers';

const user = await getUserById(1);
const offerText = "We are looking for a Full-Stack Developer...";

const { analysis, matchScore } = await analyzeJobAndMatch(offerText, user);

console.log(`Match Score: ${matchScore}%`);
console.log(`Required Skills:`, analysis.requirements.required);
```
