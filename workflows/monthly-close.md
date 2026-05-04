# Workflow: Monthly Close
> Cierre financiero mensual end-to-end

## Propósito
Orquestar el proceso completo de cierre mensual: sincronizar datos,
calcular métricas, generar reporte y actualizar el vault de Obsidian.

## Trigger
- Manual: `npm run report -- --instance {nombre}`
- Automático: GitHub Actions día 1 de cada mes (sync-data.yml)

## Secuencia de agentes

```
[data-sync]         → sincroniza Google Sheets → JSON local
      ↓
[risk-analyst]      → calcula score de riesgo del mes cerrado
      ↓
[tax-preparer]      → estima obligaciones fiscales del período
      ↓
[report-builder]    → genera resumen ejecutivo con métricas clave
      ↓
[vault-writer]      → crea/actualiza nota mensual en Obsidian
```

## Inputs requeridos
- `instance`: nombre de la entidad (family | personal-business | inc)
- `month`: mes a cerrar (default: mes anterior)
- `year`: año (default: año actual)

## Outputs
- `web/instances/{instance}/transactions.json` actualizado
- `vault/FinanceOps/{instance}/{year}/{month}.md` creado
- Resumen ejecutivo en terminal

## Manejo de errores
- Si `data-sync` falla → usar datos locales existentes, advertir
- Si `risk-analyst` falla → continuar con score 0, marcar como incompleto
- Si `vault-writer` falla → guardar reporte en `scripts/output/` como fallback
