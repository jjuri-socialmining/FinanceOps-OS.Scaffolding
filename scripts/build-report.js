#!/usr/bin/env node
/**
 * Script: build-report
 * Genera reporte ejecutivo de una instancia en terminal.
 * Uso: node scripts/build-report.js --instance family
 */
const { readInstance } = require('../tools/read-instance');
const { calculateRisk } = require('../tools/calculate-risk');
const { getDueDates }   = require('../tools/get-due-dates');

const args = process.argv.slice(2);
const instIdx = args.indexOf('--instance');
const instance = instIdx !== -1 ? args[instIdx + 1] : 'family';

try {
  const data = readInstance(instance);
  const risk = calculateRisk(data);
  const dues = getDueDates(data, 7);

  const line = '═'.repeat(50);
  console.log(`\n${line}`);
  console.log(`FINANCEOPS-OS · ${instance.toUpperCase()} · ${new Date().toLocaleDateString('es-CA', {month:'long',year:'numeric'})}`);
  console.log(line);
  console.log(`Ingresos proy:   $${risk.metrics.projIncome.toLocaleString()} ${data.config.currency.base}`);
  console.log(`Egresos proy:    $${risk.metrics.projExpenses.toLocaleString()} ${data.config.currency.base}`);
  console.log(`Resultado:       $${risk.metrics.net.toLocaleString()} ${data.config.currency.base}`);
  console.log(`Margen:          ${risk.metrics.margin}%`);
  console.log(`Cobertura:       ${risk.metrics.coverage}x`);
  console.log(`Ratio deuda:     ${risk.metrics.debtRatio}%`);
  console.log(`\nRIESGO: ${risk.score}/100 · ${risk.level.toUpperCase()}`);
  if (dues.length) {
    console.log(`\nVencimientos (7 días):`);
    dues.forEach(d => console.log(`  ${d.urgency}  ${d.name.padEnd(25)} $${d.amount} ${d.currency}   en ${d.days_left}d`));
  }
  console.log(line + '\n');
} catch(e) {
  console.error('Error:', e.message);
  process.exit(1);
}
