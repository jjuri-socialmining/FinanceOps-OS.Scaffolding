/**
 * Tool: read-instance
 * Lee y valida todos los datos de una instancia financiera.
 * Retorna config, recurring e transactions del período solicitado.
 */
const fs = require('fs');
const path = require('path');

function readInstance(instanceName, options = {}) {
  const base = path.join(__dirname, '..', 'web', 'instances', instanceName);

  if (!fs.existsSync(base)) {
    throw new Error(`Instancia '${instanceName}' no encontrada en web/instances/`);
  }

  const config      = JSON.parse(fs.readFileSync(path.join(base, 'config.json'), 'utf8'));
  const recurring   = JSON.parse(fs.readFileSync(path.join(base, 'recurring.json'), 'utf8'));
  const transactions = JSON.parse(fs.readFileSync(path.join(base, 'transactions.json'), 'utf8'));

  let filtered = transactions;
  if (options.year) {
    filtered = filtered.filter(t => new Date(t.fecha).getFullYear() === parseInt(options.year));
  }
  if (options.month) {
    filtered = filtered.filter(t => new Date(t.fecha).getMonth() + 1 === parseInt(options.month));
  }

  return { config, recurring, transactions: filtered, instance: instanceName };
}

// CLI usage: node tools/read-instance.js family --year 2026 --month 5
if (require.main === module) {
  const args = process.argv.slice(2);
  const instance = args[0];
  const opts = {};
  args.forEach((a, i) => {
    if (a === '--year')  opts.year  = args[i + 1];
    if (a === '--month') opts.month = args[i + 1];
  });
  console.log(JSON.stringify(readInstance(instance, opts), null, 2));
}

module.exports = { readInstance };
