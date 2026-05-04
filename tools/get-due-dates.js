/**
 * Tool: get-due-dates
 * Retorna vencimientos próximos ordenados por urgencia.
 */
const { toBase } = require('./convert-currency');

function getDueDates({ config, recurring }, daysAhead = 7) {
  const today = new Date();
  const alerts = [];

  recurring.expenses.forEach(exp => {
    if (!exp.day) return;

    let due = new Date(today.getFullYear(), today.getMonth(), exp.day);
    if (due < today) due.setMonth(due.getMonth() + 1);

    const daysLeft = Math.ceil((due - today) / 86400000);
    if (daysLeft <= daysAhead) {
      alerts.push({
        name:      exp.name,
        amount:    Math.round(toBase(exp.amount, exp.currency, config)),
        currency:  config.currency.base,
        due_date:  due.toLocaleDateString('es-CA'),
        days_left: daysLeft,
        urgency:   daysLeft <= 3 ? '🔴' : daysLeft <= 7 ? '🟡' : '🟢',
        category:  exp.category
      });
    }
  });

  return alerts.sort((a, b) => a.days_left - b.days_left);
}

if (require.main === module) {
  const { readInstance } = require('./read-instance');
  const data = readInstance(process.argv[2] || 'family');
  const days = parseInt(process.argv[3]) || 7;
  const dues = getDueDates(data, days);
  dues.forEach(d => {
    console.log(`${d.urgency}  ${d.name.padEnd(25)} $${d.amount} ${d.currency}   en ${d.days_left} día(s)`);
  });
}

module.exports = { getDueDates };
