# FASE 1: Setup & Infrastructure 🏗️

**Owner:** Subagent #1  
**Branch:** `feature/setup-infrastructure`  
**Status:** 🔄 En Ejecución  
**Inicio:** 2026-01-29  

---

## Objetivos

Establecer la infraestructura base del proyecto apply.job con:
- Runtime: Bun (gestor de paquetes + runtime)
- Framework: Astro (SSG/SSR)
- Styling: Tailwind CSS
- Database: SQLite + Drizzle ORM
- Linting: Biome (ESLint + Prettier replacement)
- TypeScript: Strict mode habilitado

---

## Arquitectura Técnica

### Stack Principal
- **Runtime:** Bun 1.x
- **Framework:** Astro 4.x (SSR mode)
- **Styling:** Tailwind CSS 3.x
- **Database:** SQLite (local file)
- **ORM:** Drizzle ORM + Drizzle Kit
- **Linter/Formatter:** Biome
- **TypeScript:** v5.x en strict mode

### Estructura de Carpetas
```
apply.job/
├── .planning/              # Documentación del proyecto
├── src/
│   ├── pages/             # Rutas Astro
│   ├── layouts/           # Layouts reutilizables
│   ├── components/        # Componentes UI
│   ├── db/                # Drizzle schema + migrations
│   ├── ai/                # Integración Claude API
│   ├── styles/            # CSS global + tokens
│   └── utils/             # Helpers
├── public/                # Assets estáticos
│   └── generated/         # CVs y portfolios generados
├── drizzle/               # Migraciones DB
├── astro.config.mjs       # Config Astro
├── tailwind.config.js     # Config Tailwind
├── biome.json             # Config Biome
├── tsconfig.json          # Config TypeScript
└── bun.lockb              # Lockfile Bun
```

---

## Tareas Detalladas

### 1. Inicializar Proyecto Astro con Bun
**Comando:**
```bash
bun create astro@latest . --template minimal --yes
```

**Configuración:**
- TypeScript: strict
- Instalación: Bun
- Git: inicializado

**Verificación:**
- `package.json` existe
- `astro.config.mjs` creado
- `src/pages/index.astro` generado

---

### 2. Configurar Tailwind CSS

**Instalación:**
```bash
bun add -D tailwindcss @astrojs/tailwind
bunx tailwindcss init
```

**Configuración Astro:**
```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'server', // SSR mode
});
```

**Tailwind Config:**
```js
// tailwind.config.js
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      // Design tokens se añadirán en FASE 3
    },
  },
  plugins: [],
}
```

**CSS Global:**
```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

### 3. Setup Drizzle ORM + SQLite

**Instalación:**
```bash
bun add drizzle-orm better-sqlite3
bun add -D drizzle-kit @types/better-sqlite3
```

**Schema Inicial:**
```ts
// src/db/schema.ts
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// Placeholder schema (se expandirá en FASE 2)
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});
```

**Cliente DB:**
```ts
// src/db/client.ts
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

const sqlite = new Database('sqlite.db');
export const db = drizzle(sqlite, { schema });
```

**Drizzle Config:**
```ts
// drizzle.config.ts
import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  driver: 'better-sqlite3',
  dbCredentials: {
    url: 'sqlite.db',
  },
} satisfies Config;
```

---

### 4. Configurar Biome

**Instalación:**
```bash
bun add -D @biomejs/biome
```

**Configuración:**
```json
// biome.json
{
  "$schema": "https://biomejs.dev/schemas/1.5.3/schema.json",
  "organizeImports": {
    "enabled": true
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "javascript": {
    "formatter": {
      "quoteStyle": "single",
      "semicolons": "always"
    }
  }
}
```

**Scripts package.json:**
```json
{
  "scripts": {
    "lint": "biome check .",
    "format": "biome format --write ."
  }
}
```

---

### 5. TypeScript Strict Mode

**Configuración:**
```json
// tsconfig.json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

### 6. Gitignore & Env

**.gitignore:**
```
# Dependencies
node_modules/

# Build
dist/
.astro/

# Database
*.db
*.db-journal

# Environment
.env
.env.*
!.env.example

# Generated assets
public/generated/

# OS
.DS_Store
```

**.env.example:**
```env
# Anthropic API
ANTHROPIC_API_KEY=your_api_key_here

# Database
DATABASE_URL=sqlite.db

# App
PUBLIC_APP_URL=http://localhost:4321
```

---

### 7. README.md

Incluir:
- Descripción del proyecto
- Stack tecnológico
- Requisitos (Bun)
- Comandos de setup
- Estructura de carpetas
- Roadmap (link a MASTER_PLAN)

---

## Commits Planificados

1. ✅ `feat: initialize astro project with bun`
2. ✅ `feat: setup tailwind css configuration`
3. ✅ `feat: add drizzle orm with sqlite`
4. ✅ `feat: configure biome linter and formatter`
5. ✅ `chore: setup typescript strict mode`
6. ✅ `docs: add setup instructions to readme`

---

## Verificación Pre-Merge

- [ ] `bun install` ejecuta sin errores
- [ ] `bun run dev` inicia servidor en http://localhost:4321
- [ ] `bun run lint` no reporta errores
- [ ] `bun run format` formatea correctamente
- [ ] Drizzle schema compila sin errores
- [ ] TypeScript strict mode habilitado (sin errores)
- [ ] .gitignore ignora archivos sensibles
- [ ] README con instrucciones claras

---

## Dependencias para Siguientes Fases

**FASE 2 (Database Schema):** Depende de Drizzle setup completado  
**FASE 3 (UI Components):** Depende de Tailwind + Astro configurados  
**FASE 4 (Onboarding):** Depende de FASE 2 + FASE 3  

---

**Última Actualización:** 2026-01-29  
**Status:** 🔄 En Ejecución
