# Workflow: Risk Alert
> Evaluación y notificación de riesgo financiero

## Propósito
Calcular el score de riesgo actual y generar alertas accionables
con recomendaciones Lean para reducir exposición.

## Trigger
- Comando: `/riesgo {instancia}`
- Automático: después de cada `/txn` que cambie el balance >10%

## Secuencia

```
[read-instance tool]   → cargar datos actuales de la instancia
      ↓
[calculate-risk tool]  → score 0-100 con breakdown por factor
      ↓
[risk-analyst agent]   → interpretar score y generar recomendaciones
      ↓
[Mostrar resultado]    → termómetro + acciones priorizadas
```

## Score de riesgo — factores

| Factor | Peso | Umbral crítico |
|--------|------|----------------|
| Margen neto (ingreso-egreso/ingreso) | 40% | < 10% |
| Cobertura (ingreso/egreso) | 25% | < 1.0x |
| Ratio deuda/ingreso (tarjetas) | 20% | > 35% |
| Variabilidad mensual ingresos | 15% | CV > 0.3 |
