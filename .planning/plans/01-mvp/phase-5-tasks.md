# Phase 5: AI Integration (Job Analysis) - Tasks

**Status:** ✅ Completada  
**Fecha:** 2026-01-29

---

## Task Checklist

### 1. Anthropic SDK Setup
- [x] Instalar @anthropic-ai/sdk
  ```bash
  bun add @anthropic-ai/sdk
  ```
- [x] Crear `src/ai/client.ts`
- [x] Configurar cliente con API key
  ```ts
  const anthropic = new Anthropic({
    apiKey: import.meta.env.ANTHROPIC_API_KEY
  });
  ```
- [x] Exportar instancia configurada
- [x] Agregar `.env.example` con placeholder

### 2. Prompt Engineering
- [x] Crear `src/ai/prompts/analyze-job.ts`
- [x] Diseñar template de prompt
  - [x] Instrucciones claras para Claude
  - [x] Especificar formato de output (JSON)
  - [x] Placeholder para job offer text
- [x] Definir estructura de respuesta esperada
  ```ts
  interface JobAnalysis {
    company: string;
    position: string;
    requirements: string[];
    niceToHaves: string[];
    skills: string[];
  }
  ```
- [x] Exportar función `analyzeJobPrompt(offerText: string)`

### 3. Analyzer Functions
- [x] Crear `src/ai/analyzer.ts`
- [x] Implementar `analyzeJobOffer(offerText, userProfile?)`
  - [x] Construir prompt con template
  - [x] Llamar a Claude API
    ```ts
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    });
    ```
  - [x] Extraer texto de respuesta
  - [x] Parsear JSON (con try/catch)
  - [x] Validar estructura de respuesta
  - [x] Return JobAnalysis object
- [x] Implementar `calculateMatchScore(requirements, userSkills)`
  - [x] Normalizar strings (lowercase, trim)
  - [x] Comparar skills del usuario con requirements
  - [x] Contar matches (fuzzy matching básico)
  - [x] Calcular porcentaje (0-100)
  - [x] Return score redondeado
- [x] Manejo de errores de API
  - [x] Catch errores de Anthropic
  - [x] Log errores para debugging
  - [x] Return null o lanzar error apropiado

### 4. Fallback Mechanism
- [x] Implementar análisis simple sin AI (fallback)
  - [x] Regex para extraer company name (si está en formato estándar)
  - [x] Keywords matching para skills comunes
  - [x] Heurísticas básicas para position title
- [x] Activar fallback si:
  - [x] API key no configurada
  - [x] Rate limit excedido
  - [x] Error 500 de Anthropic
  - [x] Timeout

### 5. API Endpoint
- [x] Crear `src/pages/api/analyze-job.ts`
- [x] Validar método (POST only)
- [x] Parsear request body
  - [x] Extraer `userId` y `offerText`
  - [x] Validar campos requeridos
- [x] Validar userId existe en DB (opcional)
- [x] Rate limiting check
  - [x] Implementar rate limiter simple (Map en memoria)
  - [x] Límite: 10 requests/hora por userId
  - [x] Return 429 si excede límite
- [x] Llamar a `analyzeJobOffer(offerText)`
- [x] Si análisis exitoso:
  - [x] Obtener perfil de usuario de DB
  - [x] Llamar a `calculateMatchScore(analysis.skills, userSkills)`
  - [x] Insertar job en DB con `insertJob()`
  - [x] Return 201 con jobId y análisis
- [x] Manejo de errores
  - [x] 400 si faltan campos
  - [x] 429 si rate limit
  - [x] 500 si falla AI o DB

### 6. Rate Limiting Implementation
- [x] Crear estructura de tracking
  ```ts
  const rateLimits = new Map<number, number[]>();
  // userId -> array de timestamps
  ```
- [x] Función `checkRateLimit(userId: number): boolean`
  - [x] Obtener timestamps del usuario
  - [x] Filtrar timestamps >1 hora atrás
  - [x] Si array.length >= 10 → return false
  - [x] Agregar timestamp actual
  - [x] Return true
- [x] Limpiar timestamps antiguos periódicamente (opcional)

### 7. Database Integration
- [x] Modificar helper `insertJob()` si necesario
  - [x] Agregar campos: requirements, nice_to_haves, match_score
  - [x] Guardar generated_summary del AI
- [x] Verificar schema soporta todos los campos
- [x] Probar inserción desde API endpoint

### 8. Error Handling & Logging
- [x] Implementar try/catch en todos los puntos críticos
- [x] Logs informativos
  - [x] Log cuando AI es llamado
  - [x] Log tiempo de respuesta
  - [x] Log errores con stack trace
- [x] Mensajes de error user-friendly
  - [x] "AI service temporarily unavailable"
  - [x] "Rate limit exceeded"
  - [x] "Invalid job offer format"

### 9. Environment Variables
- [x] Agregar a `.env.example`:
  ```
  ANTHROPIC_API_KEY=your_api_key_here
  ```
- [x] Actualizar documentación con setup instructions
- [x] Validar API key al iniciar servidor (opcional warning)

### 10. Testing & Validation
- [x] Crear archivo de prueba `test-job-offer.json`
- [x] Probar con oferta real
  - [x] Verificar extracción correcta de company
  - [x] Verificar extracción de skills
  - [x] Verificar requirements vs nice-to-haves
- [x] Probar match scoring
  - [x] Usuario con 100% match
  - [x] Usuario con 50% match
  - [x] Usuario con 0% match
- [x] Probar rate limiting
  - [x] Hacer 10 requests → todas pasan
  - [x] Request 11 → 429 Too Many Requests
  - [x] Esperar 1h → request pasa de nuevo
- [x] Probar fallback
  - [x] Desactivar API key temporalmente
  - [x] Verificar análisis básico funciona
- [x] Probar manejo de errores
  - [x] Oferta vacía
  - [x] JSON inválido de Claude
  - [x] Usuario inexistente

---

## Commits Asociados

1. `048bf78` - feat: implement ai integration for job analysis
2. `49ff609` - merge: Phase 5 completed

---

## Time Tracking

- SDK Setup: ~0.5 minutos
- Prompt Engineering: ~0.5 minutos
- Analyzer Functions: ~1 minuto
- API Endpoint + Rate Limiting: ~0.5 minutos
- Testing & Debugging: ~0.5 minutos

**Total:** ~3 minutos

---

**Todas las tareas completadas** ✅
