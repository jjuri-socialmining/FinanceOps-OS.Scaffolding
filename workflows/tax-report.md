# Workflow: Tax Report
> Preparación de reporte fiscal estimado

## Propósito
Estimar obligaciones fiscales del período con desglose por concepto
y calendario de vencimientos.

## Trigger
- Comando: `/reporte {instancia}` (incluido en monthly-close)
- Manual antes de declaraciones

## Secuencia

```
[read-instance tool]    → config.json (tasas fiscales) + transactions
      ↓
[tax-preparer agent]    → calcular IVA, renta, retenciones
      ↓
[report-builder agent]  → tabla fiscal con subtotales
      ↓
[vault-writer agent]    → agregar sección fiscal a la nota mensual
```

## Configuración fiscal por instancia
Cada `config.json` define:
- `tax.vat_rate`: tasa IVA local
- `tax.income_tax_rate`: tasa renta
- `tax.jurisdiction`: país/provincia (afecta reglas de cálculo)
