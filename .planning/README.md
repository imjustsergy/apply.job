# Planning Directory 📋

Directorio centralizado de planificación y tracking de desarrollo del proyecto **apply.job**.

---

## 📂 Estructura

```
.planning/
├── README.md                  # ← Estás aquí
├── WORKFLOW.md                # Framework reutilizable (léelo primero)
├── COMPLETION_SUMMARY.md      # Resumen final del proyecto completo
└── plans/
    ├── 01-mvp/               # Plan: MVP Inicial
    │   ├── MASTER_PLAN.md
    │   ├── PROGRESS.md
    │   ├── phase-1.md
    │   ├── phase-1-tasks.md
    │   └── ...
    └── 02-llm-factory/       # Plan: LLM Factory Pattern
        ├── LLMS_README.md
        ├── LLMS_MASTER_PLAN.md
        └── LLMS_PROGRESS.md
```

---

## 🎯 Propósito

Este directorio contiene **toda la planificación, tracking y documentación** del desarrollo del proyecto:

- **Plans:** Cada feature/refactorización major tiene su propio plan
- **Workflow:** Metodología estándar aplicable a cualquier proyecto
- **Progress tracking:** Estado en tiempo real de cada plan
- **Historical record:** Decisiones técnicas y lecciones aprendidas

---

## 📖 ¿Por dónde empezar?

### Si eres nuevo en el proyecto:

1. **Lee** `WORKFLOW.md` → Entender la metodología
2. **Revisa** `plans/01-mvp/MASTER_PLAN.md` → Qué se construyó
3. **Mira** `plans/01-mvp/PROGRESS.md` → Estado actual del MVP
4. **Explora** cada `phase-X.md` → Detalles de implementación

### Si vas a trabajar en un plan existente:

1. **Abre** `plans/XX-nombre/PROGRESS.md` → Ver qué fases quedan
2. **Lee** la próxima `phase-X.md` → Entender qué hacer
3. **Sigue** `WORKFLOW.md` → Ejecutar correctamente

### Si vas a crear un nuevo plan:

1. **Lee** `WORKFLOW.md` completo
2. **Crea** carpeta `plans/XX-nombre-plan/`
3. **Copia** templates y adapta a tu caso
4. **Sigue** el workflow estrictamente

---

## 📊 Plans Actuales

### **01-mvp** - MVP Inicial ✅
- **Status:** Completado (Fases 1-6)
- **Duración:** ~23 minutos
- **Resultado:** Flujo completo funcional (onboarding → AI analysis → portfolio)
- **Ver:** `plans/01-mvp/MASTER_PLAN.md`

### **02-llm-factory** - LLM Factory Pattern 🟡
- **Status:** Planificado (no iniciado)
- **Duración estimada:** 4-5 horas
- **Objetivo:** Refactorizar integración de LLMs con patrones de diseño
- **Ver:** `plans/02-llm-factory/LLMS_README.md`

---

## 🔄 Workflow en Resumen

Para CADA fase:

```
1. Planificar   → Crear phase-X.md + phase-X-tasks.md
2. Ejecutar     → Implementar marcando tareas
3. Actualizar   → Marcar [x] completadas
4. Documentar   → Actualizar phase-X.md con realidad
5. Notificar    → Reportar completado
```

**Detalle completo:** Ver `WORKFLOW.md`

---

## 🎯 Filosofía

> **"Plan before code. Document as you go. Review before merge."**

Este sistema permite:
- ✅ Transparencia total del progreso
- ✅ Onboarding rápido de nuevos colaboradores
- ✅ Histórico de decisiones técnicas
- ✅ Trabajo asíncrono efectivo
- ✅ Subagentes de IA que trabajan de forma estructurada

---

## 📁 Archivos Clave

| Archivo | Propósito |
|---------|-----------|
| `WORKFLOW.md` | Framework metodológico reutilizable |
| `plans/XX-plan/MASTER_PLAN.md` | Plan completo con todas las fases |
| `plans/XX-plan/PROGRESS.md` | Tracking de progreso en tiempo real |
| `plans/XX-plan/phase-X.md` | Documentación detallada de cada fase |
| `plans/XX-plan/phase-X-tasks.md` | Checklist granular de tareas |
| `COMPLETION_SUMMARY.md` | Resumen final al completar proyecto |

---

## 🚀 Quick Start

### Para ejecutar el siguiente plan:

```bash
# 1. Ver qué sigue
cat .planning/plans/02-llm-factory/LLMS_README.md

# 2. Revisar el plan completo
cat .planning/plans/02-llm-factory/LLMS_MASTER_PLAN.md

# 3. Ejecutar (con subagente o manualmente)
# Seguir instrucciones en WORKFLOW.md
```

### Para crear un nuevo plan:

```bash
# 1. Crear carpeta
mkdir -p .planning/plans/03-nombre-plan

# 2. Crear archivos base
touch .planning/plans/03-nombre-plan/MASTER_PLAN.md
touch .planning/plans/03-nombre-plan/PROGRESS.md

# 3. Llenar según templates en WORKFLOW.md
```

---

## 🧪 Lecciones Aprendidas

### ✅ Qué funcionó bien (Plan 01-mvp):

- **Fase 1:** Siguió workflow → documentación perfecta
- **Estructura clara:** Fácil navegar y entender qué se hizo
- **Commits descriptivos:** Histórico legible en git

### ❌ Qué mejorar:

- **Fases 2-6:** NO siguieron workflow → documentación post-mortem
- **Instrucciones a subagentes:** Deben ser MÁS explícitas sobre el workflow
- **Validación:** Checkpoint antes de pasar a siguiente fase

### 🔧 Mejoras aplicadas:

- ✅ `WORKFLOW.md` creado con instrucciones detalladas
- ✅ Templates claros para cada archivo
- ✅ Checklist de validación de cumplimiento

---

## 🤝 Contribuir

Si trabajas en este proyecto:

1. **Lee `WORKFLOW.md`** antes de empezar cualquier tarea
2. **Sigue el workflow** estrictamente
3. **Actualiza documentos** durante (no después) del desarrollo
4. **Notifica** al completar fases
5. **Propón mejoras** al workflow si encuentras problemas

---

## 📞 Soporte

- **Workflow dudas:** Ver `WORKFLOW.md` sección "Mejores Prácticas"
- **Plan específico:** Leer `README.md` de cada plan (si existe)
- **Estructura:** Este archivo

---

**Última actualización:** 2026-01-29  
**Mantenido por:** Claudito 🦀
