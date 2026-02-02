# apply.job - Especificaciones

## Concepto

Aplicación web para gestionar y optimizar el proceso de búsqueda de empleo con inteligencia artificial.

## Funcionalidad Principal

### Gestión de Candidaturas
- Centralizar todas las ofertas de trabajo en un solo lugar
- Seguimiento de estado de cada candidatura
- Historial completo de aplicaciones

### Análisis con IA
- **Análisis de ofertas:** Extraer información clave de ofertas de trabajo
- **Match scoring:** Calcular compatibilidad entre perfil y oferta usando IA
- **Generación de assets:** Crear CVs y cartas de presentación personalizados con LLM
- **Optimización:** Adaptar documentos según requisitos específicos de cada oferta

### Onboarding
- Flujo multi-step para capturar perfil completo del usuario
- Información personal, experiencia, habilidades, educación, proyectos
- Base de datos para personalización de documentos

### Shortlinks
- Generar enlaces cortos para compartir candidaturas
- Tracking de visualizaciones

## Características Clave

- **IA Integrada:** Anthropic Claude para análisis y generación
- **Rate limiting:** Control de uso de API
- **Assets generados:** CV, cover letter, LinkedIn posts
- **Dashboard:** Vista centralizada de todas las candidaturas
- **Base de datos:** SQLite con Drizzle ORM

## Stack Técnico

- **Frontend:** Astro + React (islands)
- **Styling:** Tailwind CSS
- **Backend:** Bun runtime
- **Database:** SQLite + Drizzle ORM
- **IA:** Anthropic Claude API
- **Linter:** Biome

## Estado

✅ MVP Core Completo

## Fecha de Creación

2026-01-29

## Roadmap Futuro

- Integración con plataformas de empleo (LinkedIn, Indeed)
- Panel de analytics y métricas
- Múltiples usuarios y equipos
- Templates personalizables
- Exportación de reportes
