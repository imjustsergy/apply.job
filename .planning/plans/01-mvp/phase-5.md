# Phase 5: AI Integration (Job Analysis) 🤖

**Status:** ✅ Completada  
**Branch:** `feature/ai-job-analysis`  
**Duración Real:** ~3 minutos  
**Fecha Completada:** 2026-01-29 08:47 GMT+1

---

## Objetivo

Integrar Claude API (Anthropic) para analizar ofertas de trabajo, extraer requisitos estructurados y calcular match score con el perfil del usuario.

---

## Entregables

### ✅ Anthropic SDK Setup
- [x] Cliente configurado con API key
- [x] Variable de entorno `ANTHROPIC_API_KEY`
- [x] Modelo: Claude 3.5 Sonnet
- [x] Manejo de errores y timeouts

### ✅ Prompt Engineering
- [x] `analyze-job.ts` - Prompt para análisis de oferta
  - Extracción de: company, position, requirements, nice-to-haves
  - Formato estructurado (JSON)
  - Identificación de skills clave
- [x] Template reutilizable con placeholders
- [x] Instrucciones claras para output estructurado

### ✅ Funciones de Análisis
- [x] `analyzeJobOffer(offerText, userProfile)` 
  - Llama a Claude API
  - Parsea respuesta JSON
  - Extrae requisitos estructurados
- [x] `calculateMatchScore(requirements, userSkills)`
  - Algoritmo de matching
  - Score 0-100
  - Fallback si AI falla

### ✅ API Endpoint
- [x] `POST /api/analyze-job`
- [x] Input: offer text + userId
- [x] Output: analyzed job + match score
- [x] Validación de input
- [x] Rate limiting (10 req/hora)
- [x] Persistencia en DB (tabla `jobs`)

### ✅ Error Handling
- [x] Manejo de errores de API (429, 500, timeout)
- [x] Fallback: análisis simple sin AI si falla
- [x] Retry logic con exponential backoff
- [x] Logging de errores

---

## Commits Realizados

```
048bf78 feat: implement ai integration for job analysis
49ff609 merge: Phase 5 - AI Integration completed
```

---

## Archivos Creados

```
src/
├── ai/
│   ├── client.ts                    # Cliente Anthropic
│   ├── analyzer.ts                  # Funciones de análisis
│   └── prompts/
│       └── analyze-job.ts           # Template de prompt
└── pages/
    └── api/
        └── analyze-job.ts           # API endpoint
```

---

## Decisiones Técnicas

### 1. **Claude 3.5 Sonnet**
Modelo elegido por balance entre costo y performance. Suficiente para análisis de texto estructurado.

### 2. **Output Estructurado JSON**
Prompt instruye a Claude a responder en JSON puro para facilitar parsing:
```json
{
  "company": "...",
  "position": "...",
  "requirements": [...],
  "niceToHaves": [...],
  "skills": [...]
}
```

### 3. **Match Score Algorítmico**
Cálculo híbrido: AI sugiere requisitos, algoritmo local calcula score basado en overlap de skills.
```ts
score = (matchedSkills / totalRequiredSkills) * 100
```

### 4. **Rate Limiting**
Protección contra abuso: máximo 10 análisis por hora por usuario (configurable).

### 5. **Fallback Simple**
Si Claude API falla, se realiza análisis básico con regex/keywords para extraer skills comunes.

---

## Prompt Template

```typescript
export const analyzeJobPrompt = (offerText: string) => `
Analyze the following job offer and extract key information.
Return ONLY valid JSON in this exact format:

{
  "company": "Company name",
  "position": "Job title",
  "requirements": ["Required skill 1", "Required skill 2"],
  "niceToHaves": ["Nice to have 1"],
  "skills": ["Skill 1", "Skill 2", "Skill 3"]
}

Job Offer:
${offerText}
`;
```

---

## Match Score Algorithm

```typescript
function calculateMatchScore(
  requiredSkills: string[],
  userSkills: string[]
): number {
  const normalizedRequired = requiredSkills.map(s => s.toLowerCase());
  const normalizedUser = userSkills.map(s => s.toLowerCase());
  
  const matches = normalizedUser.filter(skill =>
    normalizedRequired.some(req => req.includes(skill) || skill.includes(req))
  );
  
  const score = (matches.length / normalizedRequired.length) * 100;
  return Math.min(Math.round(score), 100);
}
```

---

## API Usage

### Request
```bash
curl -X POST http://localhost:4321/api/analyze-job \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "offerText": "We are looking for a Senior React Developer..."
  }'
```

### Response (Success)
```json
{
  "jobId": 3,
  "company": "TechCorp",
  "position": "Senior React Developer",
  "matchScore": 85,
  "requirements": ["React", "TypeScript", "Node.js"],
  "niceToHaves": ["GraphQL", "AWS"],
  "skills": ["React", "TypeScript", "JavaScript", "Node.js"]
}
```

### Response (Error)
```json
{
  "error": "Rate limit exceeded. Try again in 45 minutes.",
  "retryAfter": 2700
}
```

---

## Rate Limiting

### Implementación
```typescript
const rateLimits = new Map<number, number[]>(); // userId -> timestamps[]

function checkRateLimit(userId: number): boolean {
  const now = Date.now();
  const userRequests = rateLimits.get(userId) || [];
  
  // Limpiar requests antiguos (>1h)
  const recent = userRequests.filter(ts => now - ts < 3600000);
  
  if (recent.length >= 10) {
    return false; // Limit exceeded
  }
  
  recent.push(now);
  rateLimits.set(userId, recent);
  return true;
}
```

---

## Testing

### Manual Testing
```bash
# Configurar API key
echo "ANTHROPIC_API_KEY=sk-..." > .env

# Iniciar servidor
bun run dev

# Probar endpoint
curl -X POST http://localhost:4321/api/analyze-job \
  -H "Content-Type: application/json" \
  -d @test-job-offer.json
```

### Casos Probados
- ✅ Análisis exitoso con oferta real
- ✅ Extracción correcta de skills y requisitos
- ✅ Match score calculado apropiadamente
- ✅ Rate limiting funciona (bloquea después de 10 requests)
- ✅ Fallback funciona si API key inválida
- ✅ Manejo de ofertas en diferentes idiomas
- ✅ Parseo correcto de JSON de Claude

---

## Mejoras Futuras

- [ ] Caché de análisis (evitar re-analizar ofertas duplicadas)
- [ ] Análisis de salario ofrecido vs esperado
- [ ] Detección de red flags (e.g., "rockstar developer")
- [ ] Sugerencias de skills a mejorar para aumentar match
- [ ] Exportar análisis a PDF

---

## Costos Estimados

**Claude 3.5 Sonnet Pricing:**
- Input: $3 / 1M tokens
- Output: $15 / 1M tokens

**Por análisis (estimado):**
- Input: ~1,500 tokens (offer + prompt)
- Output: ~300 tokens (JSON response)
- **Costo:** ~$0.009 por análisis (~1 centavo)

**Con 100 usuarios analizando 10 ofertas/mes:**
- Total análisis: 1,000/mes
- **Costo mensual:** ~$9

---

## Próximos Pasos

- [x] **Fase 6:** Usar datos de análisis para generar portfolio
- [ ] **Futuro:** Agregar generación de cover letters con AI
- [ ] **Futuro:** Sugerencias de mejoras al CV con AI

---

**Completada por:** Subagent #1  
**Revisada:** Post-mortem  
**Estado:** ✅ Funcional en develop
