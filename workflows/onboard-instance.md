# Workflow: Onboard Instance
> Crear nueva entidad financiera desde cero

## Propósito
Guiar la creación completa de una nueva instancia: carpetas, config,
datos iniciales y nota de Obsidian.

## Trigger
- Comando: `/init-instancia` desde Claude Code
- CLI: `npm run init -- --name "inc"`

## Secuencia

```
[Preguntas interactivas]
      ↓ nombre, moneda base, tipo de cambio, cuentas iniciales
[Crear estructura]
      ↓ web/instances/{nombre}/ con 3 JSONs desde templates/
[vault-writer]
      ↓ vault/FinanceOps/_instances/{nombre}.md
[Validación]
      ↓ npm run validate -- --instance {nombre}
[Resumen]
      → mostrar próximos pasos al usuario
```

## Validaciones
- Nombre: solo minúsculas y guiones, sin espacios
- No sobreescribir instancia existente sin confirmación
- Moneda base debe ser CAD | USD | CLP | EUR
