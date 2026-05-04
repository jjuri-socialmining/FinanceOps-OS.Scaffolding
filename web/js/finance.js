/**
 * FINANCEOPS-OS — Motor Central
 * Fuente única de lógica de negocio financiero.
 * Compatible con browser y Node.js.
 */
const Finance = {

  async load(instanceName = 'family') {
    const base = typeof window !== 'undefined'
      ? `./instances/${instanceName}`
      : require('path').join(__dirname, '..', 'instances', instanceName);

    const readJSON = typeof window !== 'undefined'
      ? url => fetch(url).then(r => r.json())
      : file => Promise.resolve(JSON.parse(require('fs').readFileSync(file + '.json', 'utf8')));

    const [config, recurring, transactions] = await Promise.all([
      readJSON(`${base}/config`),
      readJSON(`${base}/recurring`),
      readJSON(`${base}/transactions`).catch(() => [])
    ]);

    this.instance     = instanceName;
    this.config       = config;
    this.recurring    = recurring;
    this.transactions = Array.isArray(transactions) ? transactions : [];
    return this;
  },

  toCAD(amount, currency) {
    const base  = this.config.currency.base;
    const rates = this.config.currency.rates;
    if (currency === base) return amount;
    const key = `${currency}_to_${base}`;
    return rates[key] ? amount * rates[key] : amount;
  },

  projectedMonthlyIncome() {
    return this.recurring.income.reduce((sum, src) => {
      const base = this.toCAD(src.amount, src.currency);
      if (src.frequency === 'weekly')   return sum + base * 4.33;
      if (src.frequency === 'biweekly') return sum + base * 2.17;
      return sum + base;
    }, 0);
  },

  projectedMonthlyExpenses() {
    return this.recurring.expenses.reduce((sum, exp) => {
      const base = this.toCAD(exp.amount, exp.currency);
      if (exp.frequency === 'biweekly') return sum + base * 2.17;
      return sum + base;
    }, 0);
  },

  expensesByCategory() {
    const cats = {};
    this.recurring.expenses.forEach(exp => {
      const base    = this.toCAD(exp.amount, exp.currency);
      const monthly = exp.frequency === 'biweekly' ? base * 2.17 : base;
      cats[exp.category] = (cats[exp.category] || 0) + monthly;
    });
    return cats;
  },

  dueSoon(daysAhead = 7) {
    const today  = new Date();
    const alerts = [];
    this.recurring.expenses.forEach(exp => {
      if (!exp.day) return;
      let due = new Date(today.getFullYear(), today.getMonth(), exp.day);
      if (due < today) due.setMonth(due.getMonth() + 1);
      const diff = Math.ceil((due - today) / 86400000);
      if (diff <= daysAhead) {
        alerts.push({
          name:      exp.name,
          amount:    Math.round(this.toCAD(exp.amount, exp.currency)),
          currency:  this.config.currency.base,
          due_date:  due.toLocaleDateString('es-CA'),
          days_left: diff,
          urgency:   diff <= 3 ? 'critical' : diff <= 7 ? 'warning' : 'ok',
          category:  exp.category
        });
      }
    });
    return alerts.sort((a, b) => a.days_left - b.days_left);
  },

  riskScore() {
    const ing  = this.projectedMonthlyIncome();
    const egr  = this.projectedMonthlyExpenses();
    const margin   = ing > 0 ? (ing - egr) / ing : -1;
    const coverage = egr > 0 ? ing / egr : 0;

    const cardTotal = this.recurring.expenses
      .filter(e => e.category === 'cards')
      .reduce((s, e) => s + this.toCAD(e.amount, e.currency), 0);
    const debtRatio = ing > 0 ? cardTotal / ing : 1;

    let score = 0;
    if (margin < 0)         score += 40; else if (margin < 0.1) score += 25; else if (margin < 0.2) score += 10;
    if (coverage < 1.0)     score += 25; else if (coverage < 1.2) score += 15; else if (coverage < 1.5) score += 5;
    if (debtRatio > 0.4)    score += 20; else if (debtRatio > 0.3) score += 12; else if (debtRatio > 0.2) score += 6;

    score = Math.min(100, Math.max(0, Math.round(score)));
    const level = score >= 70 ? 'Crítico' : score >= 45 ? 'Alto' : score >= 20 ? 'Moderado' : 'Bajo';
    return { score, level, margin, coverage, debtRatio, ing, egr };
  },

  summary() {
    const risk  = this.riskScore();
    const cats  = this.expensesByCategory();
    const dues  = this.dueSoon(7);
    return {
      instance:           this.instance,
      projected_income:   Math.round(risk.ing),
      projected_expenses: Math.round(risk.egr),
      net:                Math.round(risk.ing - risk.egr),
      margin_pct:         Math.round(risk.margin * 100),
      risk, categories: cats, due_soon: dues
    };
  }
};

if (typeof module !== 'undefined') module.exports = Finance;
