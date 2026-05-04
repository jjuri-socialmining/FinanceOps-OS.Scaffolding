---
tags: [finanzas, mensual, <% tp.file.folder(true).split('/')[1] %>]
instancia: <% tp.file.folder(true).split('/')[1] %>
mes: <% tp.date.now("MMMM") %>
año: <% tp.date.now("YYYY") %>
fecha_creacion: <% tp.date.now("YYYY-MM-DD") %>
---

# <% tp.file.folder(true).split('/')[1] %> — <% tp.date.now("MMMM YYYY") %>

## Resumen ejecutivo

| Concepto | Proyectado | Real | Δ |
|----------|-----------|------|---|
| Ingresos | $ | $ | |
| Egresos | $ | $ | |
| Resultado | $ | $ | |
| Riesgo | /100 | /100 | |

## Ingresos del mes

```dataview
TABLE monto, fuente, fecha
FROM "FinanceOps"
WHERE tipo = "ingreso" AND mes = this.mes AND año = this.año AND instancia = this.instancia
SORT fecha ASC
```

## Egresos del mes

```dataview
TABLE monto, categoria, tarjeta, fecha
FROM "FinanceOps"
WHERE tipo = "egreso" AND mes = this.mes AND año = this.año AND instancia = this.instancia
SORT monto DESC
```

## Vencimientos del mes

```dataview
TABLE monto, dia_pago, tarjeta
FROM "FinanceOps/_instances"
WHERE instancia = this.instancia AND dia_pago != null
SORT dia_pago ASC
```

## Notas y observaciones

-

## Acciones pendientes

- [ ] Verificar recepción de ingresos recurrentes
- [ ] Revisar saldos de tarjetas
- [ ] Actualizar tipo de cambio USD/CAD
- [ ] Confirmar cuotas Tesla
