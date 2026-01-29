# Phase 2: Database Schema & Models 🗄️

**Status:** ✅ Completada  
**Branch:** `feature/database-schema`  
**Duración Real:** ~5 minutos  
**Fecha Completada:** 2026-01-29 08:38 GMT+1

---

## Objetivo

Diseñar e implementar el schema completo de la base de datos SQLite usando Drizzle ORM, incluyendo migrations, helpers CRUD y datos de prueba.

---

## Entregables

### ✅ Schema Completo
- [x] `users` table - Perfil de usuario con experiencia, skills, educación
- [x] `jobs` table - Ofertas de trabajo analizadas
- [x] `generated_assets` table - Portfolios y CVs generados
- [x] `shortlinks` table - URL mapping para compartir

### ✅ Migrations
- [x] Sistema de migraciones con Drizzle Kit
- [x] Script `db:migrate` funcional
- [x] Migración inicial aplicada

### ✅ CRUD Helpers
- [x] `insertUser()` - Crear usuario
- [x] `getUserById()` - Obtener usuario por ID
- [x] `insertJob()` - Crear oferta
- [x] `getJobById()` - Obtener oferta por ID
- [x] `insertGeneratedAsset()` - Crear asset generado
- [x] `getAssetsByJobId()` - Obtener assets de una oferta
- [x] `createShortlink()` - Crear shortlink único
- [x] `getJobByShortcode()` - Resolver shortlink

### ✅ Seeder Script
- [x] Datos de prueba realistas
- [x] Usuario ejemplo: John Doe (Full-stack Developer)
- [x] 2 ofertas de trabajo de ejemplo
- [x] Script ejecutable con `bun run db:seed`

---

## Commits Realizados

```
5767589 feat: define complete database schema with users, jobs, assets, and shortlinks tables
b1df86e feat: update to bun:sqlite and generate initial migrations
46b9f0f feat: implement crud helper functions for all tables
16c6b8f feat: add seeder script with test data and migration runner
e854f81 merge: Phase 2 - Database Schema & Models completed
```

---

## Archivos Creados

```
src/db/
├── schema.ts          # Definición de tablas con Drizzle
├── client.ts          # Cliente de conexión SQLite
├── helpers.ts         # Funciones CRUD reutilizables
├── migrate.ts         # Runner de migraciones
└── seed.ts           # Datos de prueba

drizzle/
└── migrations/        # SQL migrations generadas
```

---

## Decisiones Técnicas

### 1. **Migración a bun:sqlite**
Inicialmente se usó `better-sqlite3`, pero se migró a `bun:sqlite` nativo para mejor performance y compatibilidad.

### 2. **Schema Denormalizado**
Los arrays JSON (experience, skills, education, projects) se almacenan como JSON en vez de tablas relacionadas para simplificar MVP.

### 3. **Timestamps Automáticos**
Todas las tablas incluyen `createdAt` y `updatedAt` con valores por defecto.

### 4. **Shortcodes Únicos**
Generación de códigos alfanuméricos de 8 caracteres para URLs amigables.

---

## Testing

### Verificación Manual
```bash
cd /home/imjustsergy/company/Projects/apply.job

# Ejecutar migrations
bun run db:migrate

# Poblar con datos de prueba
bun run db:seed

# Verificar datos
bun run drizzle-kit studio  # (si está disponible)
```

### Casos Probados
- ✅ Inserción de usuario completo
- ✅ Creación de ofertas de trabajo
- ✅ Generación de shortlinks únicos
- ✅ Consultas CRUD funcionan correctamente

---

## Próximos Pasos

- [x] **Fase 3:** Utilizar schema para validaciones Zod
- [x] **Fase 4:** Conectar onboarding con `insertUser()`
- [x] **Fase 5:** Conectar AI analysis con `insertJob()`
- [x] **Fase 6:** Conectar portfolio con `getJobByShortcode()`

---

**Completada por:** Subagent #2  
**Revisada:** Post-mortem  
**Estado:** ✅ Funcional en develop
