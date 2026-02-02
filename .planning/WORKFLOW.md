# Project Planning Workflow Framework 🏗️

**Framework de trabajo para desarrollo de proyectos complejos con subagentes de IA**

Este documento describe el workflow estándar que puedes aplicar a cualquier proyecto de software, ya sea con subagentes de IA o equipos humanos.

---

## 📂 Estructura de Archivos

```
.planning/
├── WORKFLOW.md              # ← Este documento (framework reutilizable)
├── COMPLETION_SUMMARY.md    # Resumen final al completar el proyecto
└── plans/
    ├── 01-nombre-plan/
    │   ├── MASTER_PLAN.md         # Plan maestro con todas las fases
    │   ├── PROGRESS.md            # Tracking de progreso global
    │   ├── phase-1.md             # Plan detallado de fase 1
    │   ├── phase-1-tasks.md       # Checklist de tareas fase 1
    │   ├── phase-2.md             # Plan detallado de fase 2
    │   ├── phase-2-tasks.md       # Checklist de tareas fase 2
    │   └── ...
    └── 02-nombre-plan/
        └── ...
```

### Nomenclatura

- **Plans:** `01-`, `02-`, `03-` (orden secuencial)
- **Fases:** `phase-1.md`, `phase-2.md` (numeración desde 1)
- **Masters:** `MASTER_PLAN.md` (mayúsculas, consistente)
- **Progress:** `PROGRESS.md` (uno por plan)

---

## 🔄 Workflow por Plan

Cada plan representa un **proyecto o feature major** (MVP, refactorización, nueva funcionalidad).

### **Paso 1: Crear el Plan Maestro**

**Archivo:** `plans/XX-nombre-plan/MASTER_PLAN.md`

**Contenido:**
1. **Objetivo:** ¿Qué se quiere lograr?
2. **Problema actual:** ¿Por qué es necesario?
3. **Solución propuesta:** ¿Cómo se resolverá?
4. **Fases:** Lista de fases con:
   - Nombre y emoji identificador
   - Duración estimada
   - Dependencias (qué fases deben completarse antes)
   - Objetivos específicos
   - Entregables concretos
   - Commits planificados
5. **Cronograma:** Tabla de fases con tiempos
6. **Métricas de éxito:** ¿Cómo sabemos que está completo?

**Ejemplo de estructura:**
```markdown
# Master Plan - [Nombre del Proyecto]

## Objetivo
[Descripción clara del objetivo]

## Problema Actual
[Qué se necesita cambiar/mejorar]

## Solución Propuesta
[Cómo se va a resolver]

## FASE 1: [Nombre] [Emoji]
**Duración Estimada:** X horas
**Dependencias:** Ninguna (o Fase X)

### Objetivos
- Objetivo 1
- Objetivo 2

### Entregables
- [ ] Entregable 1
- [ ] Entregable 2

### Commits Planificados
1. `tipo: descripción corta`
2. `tipo: descripción corta`

---

## FASE 2: ...
[Repetir estructura]

---

## Cronograma Estimado
| Fase | Duración | Status |
|------|----------|--------|
| 1    | Xh       | 🟡     |
```

### **Paso 2: Crear el Progress Tracker**

**Archivo:** `plans/XX-nombre-plan/PROGRESS.md`

**Contenido:**
1. **Progreso general:** Barra visual (0-100%)
2. **Tabla de fases:** Status de cada fase
3. **Archivos a crear:** Checklist
4. **Decisiones técnicas:** Decisiones pendientes
5. **Bloqueadores:** Problemas actuales
6. **Próximos pasos:** Qué sigue

**Template:**
```markdown
# [Nombre Proyecto] - Development Progress

**Status:** 🟡 En progreso

## Progreso General
[████████░░] 80%

## Fase Completion Status
| Fase | Nombre | Status | Completado | Duración |
|------|--------|--------|------------|----------|
| 1    | Setup  | 🟢 Completado | 2024-01-29 | 30 min |
| 2    | UI     | 🟡 En progreso | - | - |
| 3    | API    | 🔴 No iniciado | - | - |

**Leyenda:**
- 🔴 No iniciado
- 🟡 En progreso  
- 🟢 Completado
- ⏸️ Pausado
- ❌ Bloqueado

## Próximos Pasos
1. Completar Fase 2
2. Code review
3. Iniciar Fase 3
```

---

## 🎯 Workflow por Fase

Cada fase sigue este ciclo estricto:

```
┌──────────────────────────────────────────┐
│ 1. PLANIFICAR (crear phase-X.md/tasks)  │
└─────────────────┬────────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│ 2. EJECUTAR (implementar tareas)        │
└─────────────────┬────────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│ 3. ACTUALIZAR (marcar completadas)      │
└─────────────────┬────────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│ 4. DOCUMENTAR (actualizar phase-X.md)   │
└─────────────────┬────────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│ 5. NOTIFICAR (reportar completado)      │
└──────────────────────────────────────────┘
```

### **1. PLANIFICAR (antes de tocar código)**

#### **Crear `phase-X.md`**

**Contenido:**
- Status: 🔴 No iniciado (inicialmente)
- Branch: nombre del branch git
- Duración estimada
- Fecha de inicio
- Objetivos específicos
- Entregables (checklist)
- Commits planificados
- Archivos a crear (lista)
- Decisiones técnicas a tomar
- Testing strategy
- Próximos pasos (qué fases dependen)

**Template:**
```markdown
# Phase X: [Nombre] [Emoji]

**Status:** 🔴 No iniciado  
**Branch:** `feature/nombre-feature`  
**Duración Estimada:** X horas

## Objetivo
[Qué se logra en esta fase]

## Entregables
- [ ] Entregable 1
- [ ] Entregable 2

## Commits Planificados
1. `feat: descripción`
2. `test: descripción`

## Archivos Creados
```
src/
├── nuevo/archivo.ts
└── ...
```

## Decisiones Técnicas
- Decisión 1: [Razón]
- Decisión 2: [Razón]

## Testing
- Test 1
- Test 2

## Próximos Pasos
- Fase X+1 puede empezar tras completar
```

#### **Crear `phase-X-tasks.md`**

**Contenido:**
- Checklist detallado de TODAS las tareas
- Agrupadas por categorías lógicas
- Subtareas anidadas si es necesario
- Commits asociados al final
- Time tracking

**Template:**
```markdown
# Phase X: [Nombre] - Tasks

**Status:** 🔴 No iniciado  
**Fecha:** [Fecha]

## Task Checklist

### 1. Categoría A
- [ ] Tarea A1
  - [ ] Subtarea A1.1
  - [ ] Subtarea A1.2
- [ ] Tarea A2

### 2. Categoría B
- [ ] Tarea B1
- [ ] Tarea B2

### 3. Testing & Validation
- [ ] Test unitario X
- [ ] Test integración Y

### 4. Documentation
- [ ] Actualizar README
- [ ] Comentar código complejo

## Commits Asociados
1. `abc1234` - feat: descripción
2. `def5678` - test: descripción

## Time Tracking
- Categoría A: ~X min
- Categoría B: ~Y min
**Total:** ~Z min
```

### **2. EJECUTAR (implementación)**

**Durante la ejecución:**

1. **Ir marcando tareas en `phase-X-tasks.md`:**
   ```markdown
   - [x] Tarea completada
   - [ ] Tarea pendiente
   ```

2. **Hacer commits según el plan:**
   - Seguir mensajes de commit planificados
   - Usar conventional commits (`feat:`, `fix:`, `refactor:`, etc.)

3. **Actualizar `PROGRESS.md` si hay cambios de status:**
   ```markdown
   | 2 | UI Components | 🟡 En progreso | - | - |
   ```

4. **NO saltar a siguiente fase sin completar actual**

### **3. ACTUALIZAR (marcar completadas)**

Al terminar cada tarea:

1. Marcar `[x]` en `phase-X-tasks.md`
2. Verificar que todo el checklist esté completo antes de dar fase como terminada

### **4. DOCUMENTAR (post-ejecución)**

Al completar la fase:

1. **Actualizar `phase-X.md`:**
   ```markdown
   **Status:** ✅ Completada  
   **Duración Real:** X min/horas  
   **Fecha Completada:** YYYY-MM-DD HH:MM

   ## Commits Realizados
   ```
   abc1234 feat: implementación
   def5678 test: tests agregados
   ```

   ## Decisiones Técnicas (actualizar con lo REAL)
   - Usamos X en vez de Y porque...

   ## Testing (actualizar con resultados)
   - ✅ Test A pasó
   - ✅ Test B pasó
   ```

2. **Actualizar `PROGRESS.md`:**
   ```markdown
   | 2 | UI Components | 🟢 Completado | 2024-01-29 10:30 | 45 min |
   ```

3. **Actualizar barra de progreso:**
   ```markdown
   [████████░░] 80% → [██████████] 100%
   ```

### **5. NOTIFICAR (comunicación)**

**Al completar la fase:**

Enviar notificación clara:
```
✅ Fase X completada: [Nombre]
- Duración: X min
- Archivos creados: N
- Commits: N
- Siguiente: Fase X+1
```

**Formato de notificación estándar:**
```markdown
✅ **Fase [X]: [Nombre]** completada

**Duración:** [tiempo real]  
**Entregables:** [breve resumen]  
**Archivos:** [número o lista corta]  
**Siguiente:** [qué fase sigue o "Proyecto completo"]
```

---

## 📊 Métricas y Tracking

### **Durante el desarrollo:**

Mantener actualizado en `PROGRESS.md`:

1. **Progreso visual:**
   ```
   [████████░░] 80%
   ```

2. **Tabla de fases:**
   - Status actual (🔴🟡🟢⏸️❌)
   - Fecha de completado
   - Duración real vs estimada

3. **Decisiones pendientes:**
   ```markdown
   ## Decisiones Técnicas Pendientes
   - [ ] ¿Usar Strategy Pattern?
   - [ ] ¿Implementar caching?
   ```

4. **Bloqueadores:**
   ```markdown
   ## Bloqueadores Actuales
   - ⚠️ Esperando API key de Mistral
   ```

### **Al finalizar el proyecto:**

Crear `COMPLETION_SUMMARY.md`:

```markdown
# [Proyecto] - Completion Summary

## Resumen Ejecutivo
[Qué se logró]

## Fases Completadas
- ✅ Fase 1: Setup (30 min)
- ✅ Fase 2: Database (45 min)
- ...

## Estadísticas
- Duración total: X horas
- Commits: N
- Archivos creados: N
- Tests: N

## Decisiones Técnicas Clave
1. Decisión A: [razón]
2. Decisión B: [razón]

## Lecciones Aprendidas
- Lección 1
- Lección 2

## Próximos Pasos
- [ ] Deploy a producción
- [ ] Documentación de usuario
```

---

## 🤖 Aplicación con Subagentes de IA

### **Instrucciones para el Subagente**

Al lanzar un subagente, las instrucciones deben incluir:

```
Ejecuta el proyecto siguiendo ESTRICTAMENTE este workflow:

PARA CADA FASE:

1. ANTES de escribir código:
   - Lee plans/XX-plan/MASTER_PLAN.md
   - Crea plans/XX-plan/phase-X.md
   - Crea plans/XX-plan/phase-X-tasks.md
   - Actualiza PROGRESS.md (status = 🟡 En progreso)

2. DURANTE la ejecución:
   - Ve marcando tareas [x] en phase-X-tasks.md
   - Haz commits según lo planificado
   - Si hay desviaciones, documéntalas

3. AL TERMINAR la fase:
   - Verifica que TODAS las tareas estén [x]
   - Actualiza phase-X.md (status = ✅, duración real, decisiones)
   - Actualiza PROGRESS.md (status = 🟢, fecha, duración)
   - Notifícame: "✅ Fase X completada: [nombre] - [duración]"

4. NO pases a la siguiente fase sin confirmar que:
   - Todos los entregables están completos
   - Todos los tests pasan
   - Documentación está actualizada

Si hay errores críticos, repórtalos pero intenta resolverlos primero.
```

### **Validación de Cumplimiento**

Verificar que el subagente:
- ✅ Creó `phase-X.md` ANTES de ejecutar
- ✅ Creó `phase-X-tasks.md` ANTES de ejecutar
- ✅ Fue marcando tareas durante ejecución
- ✅ Actualizó documentos al terminar
- ✅ Notificó al completar

---

## 🚀 Desarrollo Autónomo Completo (MVP Full-Stack)

### **Concepto**

Para proyectos completos (MVP, aplicaciones end-to-end), puedes delegar el **desarrollo completo** a un sub-agente configurado para trabajar de forma **totalmente autónoma**.

**Ventajas:**
- ✅ Cero interrupciones - El agente ejecuta todo sin pedir confirmación
- ✅ Documentación perfecta - Sigue el WORKFLOW automáticamente
- ✅ Notificaciones de progreso - Solo te avisa al completar fases
- ✅ Revisión final - Tú solo configuras y testeas al final

### **Cuándo Usar Este Flujo**

✅ **Úsalo para:**
- MVPs completos (frontend + backend + DB)
- Proyectos con SPECS.md bien definidos
- Cuando tengas 1-3h para que el agente trabaje sin interrupciones
- Features complejas que requieren múltiples fases

❌ **NO usar para:**
- Tareas rápidas (<30 min)
- Decisiones arquitectónicas críticas que requieren input humano
- Proyectos sin specs claras

### **Workflow de Lanzamiento**

#### **1. Preparación (5 minutos)**

Antes de lanzar el sub-agente:

```markdown
1. ✅ Crear SPECS.md con:
   - Concepto y objetivo claro
   - Funcionalidad principal
   - Características clave
   - Restricciones técnicas (si las hay)

2. ✅ Copiar WORKFLOW.md a .planning/
   cp .templates/WORKFLOW.md {proyecto}/.planning/

3. ✅ Definir scope del MVP
   - Qué SÍ debe incluir (core features)
   - Qué NO debe incluir (futuras fases)
```

#### **2. Instrucciones para Sub-Agente Autónomo**

Template completo para `sessions_spawn`:

```
Desarrolla el MVP de {PROYECTO} siguiendo ESTRICTAMENTE el workflow estándar.

**CONTEXTO:**
- Proyecto: /ruta/a/{proyecto}
- SPECS: {proyecto}/SPECS.md (léelo primero)
- WORKFLOW: {proyecto}/.planning/WORKFLOW.md (OBLIGATORIO seguirlo)

**AUTONOMÍA TOTAL:**
- NO pidas confirmaciones durante el desarrollo
- Toma todas las decisiones técnicas necesarias (justifícalas en MASTER_PLAN)
- Solo notifica al completar cada fase
- Resuelve errores por tu cuenta (documenta soluciones)

**WORKFLOW OBLIGATORIO (NO SALTAR PASOS):**

ANTES DE ESCRIBIR CÓDIGO:
1. Lee SPECS.md y WORKFLOW.md completamente
2. Crea .planning/plans/01-mvp/MASTER_PLAN.md con:
   - Todas las fases necesarias para MVP funcional
   - Duración estimada por fase
   - Entregables concretos
   - Stack técnico elegido (justifica decisiones)
   - Decisiones arquitectónicas clave
3. Crea .planning/plans/01-mvp/PROGRESS.md

PARA CADA FASE:
1. PLANIFICAR (antes de tocar código):
   - Crea phase-X.md
   - Crea phase-X-tasks.md
   - Actualiza PROGRESS.md (🟡 En progreso)

2. EJECUTAR:
   - Marca tareas [x] conforme avances
   - Commits según plan (conventional commits)
   - Resuelve errores sin pedir ayuda

3. DOCUMENTAR (al terminar fase):
   - Actualiza phase-X.md (status ✅, duración real)
   - Actualiza PROGRESS.md (🟢 Completado)
   - Notifícame: "✅ Fase X completada: [nombre] - [duración]"

4. NO pases a siguiente fase sin completar actual

**MVP DEBE INCLUIR:**
[Listar requisitos mínimos específicos del proyecto]
- Frontend funcional
- Backend con lógica core
- Base de datos configurada
- README con instrucciones
- Testing básico
- .env.example con variables necesarias

**STACK TÉCNICO:**
[Sugerir stack o dejar que el agente elija]
- Elige el más apropiado pero justifica en MASTER_PLAN
- Prioriza simplicidad y rapidez de desarrollo
- Documenta dependencias en package.json/requirements.txt

**DELIVERABLE FINAL:**
MVP funcional + documentación completa + estructura de planning siguiendo WORKFLOW.md

**RESTRICCIONES:**
- Directorio de trabajo: /ruta/a/{proyecto}/
- NO crear código fuera del directorio del proyecto
- Commits descriptivos (conventional commits)
- Testing básico incluido
- NO usar APIs de pago sin configuración previa

Cuando completes todas las fases, crea COMPLETION_SUMMARY.md y notifícame con:
- Resumen ejecutivo del MVP
- Qué se construyó
- Configuraciones pendientes (APIs, env vars)
- Instrucciones para testing

¿Alguna duda antes de empezar?
```

#### **3. Lanzar Sub-Agente**

```bash
sessions_spawn(
  task="[Instrucciones completas de arriba]",
  label="{proyecto}-mvp",
  cleanup="keep",  # Mantener sesión para debugging
  runTimeoutSeconds=7200  # 2 horas máximo
)
```

#### **4. Durante el Desarrollo**

**Tú no haces nada** 🦀

El sub-agente:
- Lee SPECS y WORKFLOW
- Crea toda la estructura de planificación
- Desarrolla fase por fase
- Te notifica solo cuando completa fases importantes

**Monitoreo opcional:**
```bash
# Ver progreso en tiempo real
sessions_list(limit=5, messageLimit=3)

# Ver histórico completo
sessions_history(sessionKey="agent:main:subagent:{id}")
```

#### **5. Al Finalizar**

El sub-agente entregará:

1. **COMPLETION_SUMMARY.md** con:
   - Resumen ejecutivo
   - Estadísticas (fases, commits, archivos)
   - Decisiones técnicas clave
   - Configuraciones pendientes
   - Instrucciones de testing

2. **Código completo** en el directorio del proyecto

3. **Documentación completa** en `.planning/`

### **Tu Trabajo Post-Desarrollo (30-60 min)**

Una vez el sub-agente termina:

```markdown
1. ✅ Revisar COMPLETION_SUMMARY.md
2. ✅ Configurar variables de entorno (.env)
3. ✅ Configurar APIs necesarias (keys, webhooks)
4. ✅ Instalar dependencias (npm install / pip install)
5. ✅ Ejecutar migraciones de DB si hay
6. ✅ Testear funcionalidad core
7. ✅ Reportar bugs encontrados (crear issues o fases adicionales)
```

### **Ejemplo Real: TransitGuide MVP**

**Proyecto:** Aplicación web para información de transporte público

**Preparación (5 min):**
```markdown
✅ SPECS.md creado con:
   - Búsqueda de ciudades
   - Integración LLM para ciudades no precargadas
   - Sistema de email para notificaciones
   - Ciudades de ejemplo precargadas

✅ WORKFLOW.md copiado a .planning/

✅ Scope definido:
   - SÍ: Frontend + Backend + LLM + Email + 2-3 ciudades ejemplo
   - NO: Panel admin, analytics, múltiples idiomas
```

**Lanzamiento:**
```typescript
sessions_spawn(
  task="Desarrolla el MVP de TransitGuide...",
  label="transitguide-mvp",
  cleanup="keep",
  runTimeoutSeconds=7200
)
```

**Durante desarrollo (1.5h):**
- Usuario hace otras cosas
- Sub-agente notifica: "✅ Fase 1 completada: Setup - 20 min"
- Sub-agente notifica: "✅ Fase 2 completada: Frontend - 35 min"
- etc.

**Al finalizar:**
- COMPLETION_SUMMARY.md con todo lo necesario
- MVP funcional listo para configurar y testear

**Post-desarrollo (45 min):**
- Configurar API keys (OpenRouter, SendGrid)
- npm install && npm run dev
- Testear búsqueda y email
- Reportar mejoras si es necesario

### **Mejores Prácticas para Autonomía**

#### **DO's ✅**

- ✅ SPECS.md muy claro - El agente necesita contexto completo
- ✅ Definir stack sugerido - Evita decisiones muy abstractas
- ✅ Timeout generoso - 2-3h para proyectos complejos
- ✅ cleanup="keep" - Mantener sesión para debugging
- ✅ Revisar MASTER_PLAN antes de continuar - Validar que entendió bien
- ✅ Instrucciones explícitas sobre autonomía - "NO pidas confirmaciones"
- ✅ Listar configuraciones necesarias - APIs, env vars, etc.

#### **DON'Ts ❌**

- ❌ SPECS vagos - "Haz una app de transporte" (muy abierto)
- ❌ Timeout muy corto - El agente podría cortar a mitad de fase
- ❌ Interrumpir durante ejecución - Déjalo trabajar
- ❌ Olvidar .env.example - Documenta qué keys necesitas
- ❌ Asumir que funciona sin testear - Siempre revisa el código
- ❌ No revisar COMPLETION_SUMMARY - Tiene info crítica de config

### **Checklist de Lanzamiento Rápido**

Antes de lanzar sub-agente autónomo:

```markdown
- [ ] SPECS.md creado y completo
- [ ] WORKFLOW.md copiado a .planning/
- [ ] Scope MVP definido (qué SÍ y qué NO)
- [ ] Stack técnico decidido o sugerido
- [ ] Instrucciones explícitas de autonomía
- [ ] Timeout configurado (≥2h para MVPs)
- [ ] cleanup="keep" para debugging
- [ ] Lista de configuraciones necesarias mencionada
- [ ] Tiempo disponible para revisar al finalizar (30-60 min)
```

### **Troubleshooting**

**Problema:** Sub-agente pide confirmaciones
**Solución:** Añadir explícitamente "NO pidas confirmaciones - toma decisiones y justifícalas"

**Problema:** Timeout antes de terminar
**Solución:** Aumentar runTimeoutSeconds o dividir en múltiples planes

**Problema:** Stack técnico muy complejo
**Solución:** Sugerir stack específico en instrucciones

**Problema:** No creó MASTER_PLAN
**Solución:** Revisar que leyó WORKFLOW.md - relanzar con instrucciones más explícitas

---

## 🔧 Adaptaciones para Equipos Humanos

El mismo workflow aplica para equipos:

1. **MASTER_PLAN.md** → Product Owner/Tech Lead crea
2. **phase-X.md** → Desarrollador asignado crea antes de empezar
3. **phase-X-tasks.md** → Desarrollador desglosa tareas
4. **PROGRESS.md** → Scrum Master/Lead actualiza en standups
5. **Notificaciones** → En Slack/Discord al completar fases

**Ventajas:**
- Transparencia total del progreso
- Documentación automática
- Onboarding rápido de nuevos miembros
- Histórico completo de decisiones

---

## 📏 Mejores Prácticas

### **DO's ✅**

- ✅ Crear planificación ANTES de codear
- ✅ Actualizar documentos durante ejecución (no al final)
- ✅ Commits descriptivos según plan
- ✅ Marcar tareas conforme se completan
- ✅ Documentar decisiones técnicas REALES (no solo las planeadas)
- ✅ Notificar al completar cada fase
- ✅ Mantener PROGRESS.md actualizado
- ✅ Crear README.md en cada plan explicando su propósito

### **DON'Ts ❌**

- ❌ Saltar planificación e ir directo a código
- ❌ Crear `phase-X.md` DESPUÉS de implementar (post-mortem)
- ❌ Copiar/pegar templates sin adaptar al proyecto
- ❌ Dejar tareas sin marcar `[x]`
- ❌ Pasar a siguiente fase con la anterior incompleta
- ❌ Documentar solo al final (memoria es falible)
- ❌ Commits genéricos ("fixes", "updates")

---

## 🎓 Ejemplo Real: apply.job

Ver estructura completa en:
```
.planning/plans/01-mvp/
.planning/plans/02-llm-factory/
```

**Lecciones del proyecto:**
- ✅ Fase 1 siguió workflow → documentación perfecta
- ❌ Fases 2-6 NO siguieron workflow → tuve que crear docs post-mortem
- 📝 Mejora: Instrucciones explícitas al subagente

---

## 🚀 Checklist de Inicio de Proyecto

Antes de empezar cualquier proyecto nuevo:

- [ ] Crear carpeta `.planning/`
- [ ] Copiar este `WORKFLOW.md` al proyecto
- [ ] Crear `plans/01-nombre/`
- [ ] Crear `MASTER_PLAN.md` con todas las fases
- [ ] Crear `PROGRESS.md` inicial
- [ ] Si usas subagentes: preparar instrucciones que referencien este workflow
- [ ] Commit inicial: `docs: add project planning structure`

---

## 📚 Templates Reutilizables

Ver en: `.planning/templates/` (si existen)

- `MASTER_PLAN.template.md`
- `PROGRESS.template.md`
- `phase-X.template.md`
- `phase-X-tasks.template.md`

---

## 🔄 Versionado del Workflow

**Versión:** 1.0  
**Última actualización:** 2026-01-29  
**Cambios:**
- Initial release
- Basado en experiencia de apply.job MVP + LLM Factory

**Mejoras futuras:**
- [ ] Integración con project management tools (Jira, Linear)
- [ ] Scripts de automatización (generar templates)
- [ ] CLI para crear estructura automáticamente
- [ ] Integración con CI/CD para validar checklist

---

**Creado por:** Claudito 🦀  
**Licencia:** Reutilizable para cualquier proyecto

---

**¿Preguntas?** Este workflow es un framework vivo. Adáptalo a tus necesidades pero mantén la esencia: **planificar → ejecutar → documentar → notificar**.
