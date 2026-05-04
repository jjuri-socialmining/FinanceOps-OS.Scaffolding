/**
 * Tool: calculate-risk
 * Calcula el score de riesgo financiero 0-100 para una instancia.
 * Recibe el output de read-instance, retorna score y breakdown.
 */
const { toBase } = require('./convert-currency');

function calculateRisk({ config, recurring, transactions }) {
  const rates = config.currency;

  // Ingresos mensuales proyectados
  const projIncome = recurring.income.reduce((sum, src) => {
    const cad = toBase(src.amount, src.currency, config);
    if (src.frequency === 'weekly')    return sum + cad * 4.33;
    if (src.frequency === 'biweekly')  return sum + cad * 2.17;
    return sum + cad;
  }, 0);

  // Egresos mensuales proyectados
  const projExpenses = recurring.expenses.reduce((sum, exp) => {
    const cad = toBase(exp.amount, exp.currency, config);
    if (exp.frequency === 'biweekly') return sum + cad * 2.17;
    return sum + cad;
  }, 0);

  // Egresos en tarjetas (ratio deuda/ingreso)
  const cardExpenses = recurring.expenses
    .filter(e => e.category === 'cards')
    .reduce((sum, e) => sum + toBase(e.amount, e.currency, config), 0);

  // Variabilidad de ingresos reales (últimos 3 meses)
  const monthlyIncome = {};
  transactions.filter(t => t.tipo === 'ingreso').forEach(t => {
    const m = t.fecha.slice(0, 7);
    monthlyIncome[m] = (monthlyIncome[m] || 0) + toBase(t.monto, t.moneda || 'CAD', config);
  });
  const incomeVals = Object.values(monthlyIncome);
  let variabilityCV = 0;
  if (incomeVals.length >= 2) {
    const avg = incomeVals.reduce((a, b) => a + b, 0) / incomeVals.length;
    const std = Math.sqrt(incomeVals.map(v => (v - avg) ** 2).reduce((a, b) => a + b, 0) / incomeVals.length);
    variabilityCV = avg > 0 ? std / avg : 0;
  }

  // Calcular factores
  const margin     = projIncome > 0 ? (projIncome - projExpenses) / projIncome : -1;
  const coverage   = projExpenses > 0 ? projIncome / projExpenses : 0;
  const debtRatio  = projIncome > 0 ? cardExpenses / projIncome : 1;

  // Score (0 = sin riesgo, 100 = crítico)
  let score = 0;
  const factors = {};

  // Factor 1: Margen neto (peso 40%)
  if (margin < 0)        { factors.margin = { score: 40, label: 'Crítico' }; score += 40; }
  else if (margin < 0.1) { factors.margin = { score: 25, label: 'Alto' };    score += 25; }
  else if (margin < 0.2) { factors.margin = { score: 10, label: 'Moderado'}; score += 10; }
  else                   { factors.margin = { score: 0,  label: 'Bajo' }; }

  // Factor 2: Cobertura I/E (peso 25%)
  if (coverage < 1.0)    { factors.coverage = { score: 25, label: 'Crítico' }; score += 25; }
  else if (coverage < 1.2){ factors.coverage = { score: 15, label: 'Alto' };   score += 15; }
  else if (coverage < 1.5){ factors.coverage = { score: 5,  label: 'Moderado'};score += 5; }
  else                    { factors.coverage = { score: 0,  label: 'Bajo' }; }

  // Factor 3: Ratio deuda (peso 20%)
  if (debtRatio > 0.4)   { factors.debtRatio = { score: 20, label: 'Crítico' }; score += 20; }
  else if (debtRatio > 0.3){ factors.debtRatio = { score: 12, label: 'Alto' };  score += 12; }
  else if (debtRatio > 0.2){ factors.debtRatio = { score: 6,  label: 'Moderado'};score += 6; }
  else                     { factors.debtRatio = { score: 0,  label: 'Bajo' }; }

  // Factor 4: Variabilidad (peso 15%)
  if (variabilityCV > 0.5)      { factors.variability = { score: 15, label: 'Crítico' }; score += 15; }
  else if (variabilityCV > 0.3)  { factors.variability = { score: 8,  label: 'Alto' };    score += 8; }
  else if (variabilityCV > 0.15) { factors.variability = { score: 3,  label: 'Moderado'};score += 3; }
  else                           { factors.variability = { score: 0,  label: 'Bajo' }; }

  score = Math.min(100, Math.max(0, Math.round(score)));
  const level = score >= 70 ? 'Crítico' : score >= 45 ? 'Alto' : score >= 20 ? 'Moderado' : 'Bajo';

  return {
    score, level, factors,
    metrics: {
      projIncome:  Math.round(projIncome),
      projExpenses: Math.round(projExpenses),
      net:         Math.round(projIncome - projExpenses),
      margin:      Math.round(margin * 100),
      coverage:    Math.round(coverage * 100) / 100,
      debtRatio:   Math.round(debtRatio * 100),
      variabilityCV: Math.round(variabilityCV * 100) / 100
    }
  };
}

if (require.main === module) {
  const { readInstance } = require('./read-instance');
  const data = readInstance(process.argv[2] || 'family');
  console.log(JSON.stringify(calculateRisk(data), null, 2));
}

module.exports = { calculateRisk };
