---
tags: [finanzas, dashboard]
---

# FINANCEOPS-OS — Dashboard consolidado

## Resumen por instancia

```dataview
TABLE instancia, projected_income, projected_expenses, risk_score
FROM "FinanceOps/_instances"
SORT instancia ASC
```

## Vencimientos próximos (todas las instancias)

```dataview
TABLE instancia, nombre, monto, dia_pago
FROM "FinanceOps/_instances"
WHERE dia_pago != null
SORT dia_pago ASC
LIMIT 10
```

## Notas del mes

```dataview
LIST
FROM "FinanceOps"
WHERE mes = date(today).month AND año = date(today).year
SORT instancia ASC
```
