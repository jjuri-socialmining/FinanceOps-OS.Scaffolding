// risk.js — Helpers del termómetro de riesgos
// Lógica de scoring extendida y helpers de presentación

function getRiskEmoji(score) {
  if (score >= 70) return '🔴';
  if (score >= 45) return '🟠';
  if (score >= 20) return '🟡';
  return '🟢';
}

function getRiskRecommendations(riskData) {
  const recs = [];
  if (riskData.margin < 0.1)     recs.push('Aplicar Lean a egresos variables — identifica desperdicios por categoría');
  if (riskData.coverage < 1.2)   recs.push('Cobertura ajustada — diversifica fuentes de ingreso');
  if (riskData.debtRatio > 0.3)  recs.push('Ratio de deuda alto — prioriza pago de tarjetas con mayor tasa');
  recs.push('Mantén fondo de emergencia = 3 meses de egresos fijos');
  return recs;
}
